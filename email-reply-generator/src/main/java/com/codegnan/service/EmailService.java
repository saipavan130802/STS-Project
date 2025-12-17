package com.codegnan.service;

import org.springframework.ai.google.genai.GoogleGenAiChatModel;
import org.springframework.stereotype.Service;

import com.codegnan.entity.EmailRequest;

@Service
public class EmailService {
	private final GoogleGenAiChatModel model;
	
	


	public EmailService(GoogleGenAiChatModel model) {
		super();
		this.model = model;
	}

	public String generateReply(EmailRequest req) {
		String prompt =buildPrompt(req);

		String res=model.call(prompt);
		System.out.println("AI:"+res);
		return res;
	}

	private String buildPrompt(EmailRequest req) {
		String prompt="";
		prompt+="Generate exactly ONE professional email reply to the following message. "
                + "Do NOT provide multiple options, explanations, notes, or analysis. "
                + "Do NOT include a subject line. "
                + "Your response should ONLY contain the final email text. ";
		if(req.getTone()!=null && !req.getTone().isEmpty()) {
			prompt+="Use a "+req.getTone()+" tone.";
					
		}
		
		prompt+="\n Original email:\n"+req.getEmailContent();
		System.out.println("U:"+prompt);
		return prompt;
	}

}
