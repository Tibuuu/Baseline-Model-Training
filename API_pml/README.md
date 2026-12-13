# Online Shoppers Purchase Prediction

## Project structure
```
API_pml/
  main.py            
  model/             
  front_end/         
  ML_backend.ipynb   
  report.pdf         
```

## Requirements
- Python 3.13.5 
- Node.js v20.19.2

## Run the backend
```bash
pip install -r requirements.txt
npm start run #on front_end
python -m uvicorn main:app --reload --port 8000 #on back_end
```
API docs: http://localhost:8000/docs

## Run the frontend
```bash
cd front_end
npm install
npm start
```
Open http://localhost:3000 

## Making a prediction
TODO: short example (see section 3 below).
