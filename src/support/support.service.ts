import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ChatGoogleGenerativeAI } from '@langchain/google-genai';

@Injectable()
export class SupportService {
  private readonly model: ChatGoogleGenerativeAI;

  constructor(private readonly config: ConfigService) {
    this.model = new ChatGoogleGenerativeAI({
      model: this.config.getOrThrow<string>('GEMINI_MODEL'),
      apiKey: this.config.getOrThrow<string>('GOOGLE_API_KEY'),
      temperature: 0,
    });
  }

  async chat(message: string) {
    // Send the message to Gemini through LangChain
    const response = await this.model.invoke(message);

    return {
      response: response.content,
    };
  }
}
