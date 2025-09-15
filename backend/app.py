from flask import Flask, request, jsonify
import os
import requests

app = Flask(__name__)

@app.route('/api/chat', methods=['POST'])
def chat():
    try:
        data = request.get_json()
        message = data.get('message', '')
        if not message:
            return jsonify({'error': 'No message provided'}), 400

        HF_API_TOKEN = os.getenv('HF_API_TOKEN')
        if not HF_API_TOKEN:
            return jsonify({'error': 'Missing Hugging Face API token'}), 500

        HF_MODEL_URL = "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2"
        headers = {"Authorization": f"Bearer {HF_API_TOKEN}"}
        payload = {"inputs": message}

        hf_response = requests.post(HF_MODEL_URL, headers=headers, json=payload)
        if hf_response.status_code != 200:
            print(f"Hugging Face API error: {hf_response.text}")
            return jsonify({'error': 'Chatbot service unavailable'}), 500

        result = hf_response.json()
        reply = result.get('generated_text', 'Sorry, I could not understand.')
        return jsonify({'response': reply})

    except Exception as e:
        print(f"Chatbot error: {e}")
        return jsonify({'error': str(e)}), 500