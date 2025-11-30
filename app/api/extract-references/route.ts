import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// POST /api/extract-references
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
    const { pdfBase64 } = body;

    if (!pdfBase64) {
      return NextResponse.json(
        { error: '缺少 PDF 数据' },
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

    // Vercel 部署不需要代理配置

    // 初始化 Gemini AI
    const genAI = new GoogleGenerativeAI(apiKey);
    
    // 使用支持 JSON 模式的模型
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
      generationConfig: {
        responseMimeType: 'application/json',
      },
    });

    // 清理 Base64 字符串
    const cleanBase64 = pdfBase64.replace(/^data:application\/pdf;base64,/, '');

    // 构建提示词
    const prompt = `Please analyze the 'References' or 'Bibliography' section of this PDF document. 
Extract all references listed and return them as a JSON array with the following structure:

[
  {
    "index": "reference number or identifier (e.g., '[1]', '1.')",
    "content": "full text of the reference citation",
    "searchQuery": "cleaned string with just title and authors, optimized for search"
  }
]

Ensure the 'index' matches the document's citation style exactly.`;

    // 调用 Gemini API (传入 PDF 文件)
    const result = await model.generateContent([
      {
        inlineData: {
          mimeType: 'application/pdf',
          data: cleanBase64,
        },
      },
      { text: prompt },
    ]);

    const response = await result.response;
    const text = response.text();

    if (text) {
      try {
        const references = JSON.parse(text);
        return NextResponse.json({ references });
      } catch (parseError) {
        console.error('Error parsing JSON response:', parseError);
        return NextResponse.json({ references: [] });
      }
    }
    
    return NextResponse.json({ references: [] });

  } catch (error: any) {
    console.error('Error extracting references:', error);
    return NextResponse.json(
      { 
        error: error.message || '无法解析PDF中的参考文献，请确保文件包含标准的参考文献章节。' 
      },
      { status: 500 }
    );
  }
}

