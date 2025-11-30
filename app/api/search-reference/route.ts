import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// POST /api/search-reference
export async function POST(request: NextRequest) {
  try {
    // 1. 检查用户是否登录
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json(
        { error: '请先登录' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { query } = body;

    if (!query) {
      return NextResponse.json(
        { error: '缺少搜索查询' },
        { status: 400 }
      );
    }

    // 从环境变量获取 API Key
    const apiKey = process.env.GEMINI_API_KEY;
    
    if (!apiKey) {
      console.error('GEMINI_API_KEY not found in environment variables');
      return NextResponse.json(
        { error: 'API 配置错误，请联系管理员' },
        { status: 500 }
      );
    }

    // 初始化 Gemini AI
    const genAI = new GoogleGenerativeAI(apiKey);
    
    // 使用支持 Google Search 的模型（带 grounding）
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
    });

    // 构建搜索提示词
    const prompt = `Search for this academic paper: "${query}". 
    
Please:
1. Provide a concise summary of what this paper is about (in Chinese).
2. If found, verify the title and authors.
3. Focus on finding the actual content/abstract.
4. Include relevant sources and download links if available.`;

    // 调用 Gemini API
    const result = await model.generateContent(prompt);

    const response = await result.response;
    const summary = response.text() || '未找到相关摘要信息。';
    
    // 注意：@google/generative-ai 可能不支持 grounding metadata
    // 如果需要搜索来源，可能需要使用 @google/genai 包
    const sources: Array<{ uri: string; title: string }> = [];
    
    // 尝试提取来源（如果 API 支持）
    try {
      const candidates = (response as any).candidates || [];
      const groundingMetadata = candidates[0]?.groundingMetadata;
      const groundingChunks = groundingMetadata?.groundingChunks || [];
      
      if (groundingChunks.length > 0) {
        const extractedSources = groundingChunks
          .filter((chunk: any) => chunk.web)
          .map((chunk: any) => ({
            uri: chunk.web?.uri || '',
            title: chunk.web?.title || 'Source Link',
          }))
          .filter((source: any) => source.uri);
        
        // 去重
        const uniqueSources = extractedSources.filter((source: any, index: number, self: any[]) =>
          index === self.findIndex((s: any) => s.uri === source.uri)
        );
        
        sources.push(...uniqueSources);
      }
    } catch (err) {
      console.log('无法提取来源链接（API 可能不支持 grounding）');
    }

    return NextResponse.json({
      summary,
      sources,
    });

  } catch (error: any) {
    console.error('Error searching reference:', error);
    return NextResponse.json(
      { 
        error: error.message || '搜索失败，请稍后重试。' 
      },
      { status: 500 }
    );
  }
}

