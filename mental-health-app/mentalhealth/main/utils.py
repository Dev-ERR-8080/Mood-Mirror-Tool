import json
import re
from AImodel import GeminiModel
import os
import logging

gemini_model = GeminiModel()
logger = logging.getLogger("main.utils")

def clean_json_response(response_text):
    try:
       
        cleaned = response_text.strip().strip("`").replace("json", "")
        return json.loads(cleaned)
    except Exception:
        return [q.strip() for q in response_text.split(",") if q.strip()]

def clean_json_response2(response_text):
    try:
        clean_text = response_text.strip()
        if clean_text.startswith("```json"):
            clean_text = clean_text.strip('`').replace("json", "", 1).strip()
        elif clean_text.startswith("```"):
             clean_text = clean_text.strip('`').strip()
        
        return json.loads(clean_text)
    
    except Exception:
        raise
    
def generate_questions(request):
    prompt = """
    Generate 5 short and simple self-assessment questions to help analyze a user's mental health and mood.
    Example: "How often have you felt anxious in the last week?"
    Return only the questions in list format separated by commas.
    """
    response = gemini_model.generate_text(prompt)
    return clean_json_response(response)


SCORE_MAP = {
    "Not at all": 0,
    "Several days": 1,
    "More than half the days": 2,
    "Nearly every day": 3,
}

def analyze_mood(answers: dict, total_score: int) -> dict:
    """
    Calls the Gemini API to analyze assessment responses and returns structured JSON.
    """
    
    response_list = [f"- Q: {q} | A: {a}" for q, a in answers.items()]
    response_list = [f"- Q: {q} | A: {a}" for q, a in answers.items()]
    responses_str = "\n".join(response_list)
    logger.info(f"User Responses for Analysis:\n{responses_str}")
    
    prompt = f"""
    Analyze the following user assessment responses which resulted in a total score of {total_score} 
    (Score range is 0-24, where 0 is minimal and 24 is severe).

    Based on the responses and the score, provide a comprehensive analysis.
    
    You MUST return the output as a single, valid JSON object with the following keys:
    1. "score": (number) The numerical total score (must be {total_score}).
    2. "level": (string) Severity level (must be one of: "minimal", "mild", "moderate", "severe").
    3. "title": (string) A concise summary title (e.g., "Moderate Stress Indicators").
    4. "description": (string) A detailed, empathetic description of the results.
    5. "recommendations": (list of strings) A list of 3-5 actionable steps the user should take.

    USER RESPONSES:
    {responses_str}
    """
    response = gemini_model.generate_text(prompt)
    logger.info(f"Gemini Response: {response}")
    
    analysis_dict = clean_json_response2(response)
    logger.info(f"Cleaned Analysis Response: {analysis_dict}")
    
    try:
        analysis_json = analysis_dict

        if analysis_json.get("score") != total_score:
            analysis_json["score"] = total_score
            
        return analysis_json
        
    except Exception as e:
        logger.error(f"Error during final analysis processing: {e}", exc_info=True)
        return {
            "score": total_score,
            "level": "unknown",
            "title": "Analysis Unavailable",
            "description": "Unable to process final analysis structure.",
            "recommendations": []
        }