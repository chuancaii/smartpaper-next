import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// POST /api/analyze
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

    // 从请求体获取 PDF 文本内容
    const body = await request.json();
    const { pdfText, prompt } = body;

    if (!pdfText) {
      return NextResponse.json(
        { error: '缺少 PDF 文本内容' },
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
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    // 构建提示词
    const defaultPrompt = `请分析以下 PDF 文档内容，提取关键信息并总结：\n\n${pdfText}`;
    const finalPrompt = prompt || defaultPrompt;

    // 调用 Gemini API
    const result = await model.generateContent(finalPrompt);
    const response = await result.response;
    const text = response.text();

    // 返回分析结果
    return NextResponse.json({
      success: true,
      analysis: text,
      timestamp: new Date().toISOString(),
    });

  } catch (error: any) {
    console.error('Error analyzing PDF:', error);
    return NextResponse.json(
      { 
        error: error.message || '分析失败，请稍后重试',
        details: process.env.NODE_ENV === 'development' ? error.stack : undefined
      },
      { status: 500 }
    );
  }
}

// 可选：添加 GET 方法用于健康检查
export async function GET() {
  return NextResponse.json({
    message: 'PDF 分析 API 正常运行',
    endpoint: '/api/analyze',
    method: 'POST',
    requiredFields: ['pdfText'],
    optionalFields: ['prompt']
  });
}

