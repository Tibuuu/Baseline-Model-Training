import { useState } from "react";
import useFetch from "./useFetch";
import { postPredict } from "./api";

// Example row (2nd row of the dataset) so the form never starts empty
const START = {
  Administrative: 0, Administrative_Duration: 0, Informational: 0,
  Informational_Duration: 0, ProductRelated: 2, ProductRelated_Duration: 64,
  BounceRates: 0, ExitRates: 0.1, PageValues: 0, SpecialDay: 0,
  Month: "Feb", OperatingSystems: 2, Browser: 2, Region: 1,
  TrafficType: 2, VisitorType: "Returning_Visitor", Weekend: false,
};

const PredictForm = ({ threshold }) => {
  const { data: fields, isPending, error } = useFetch("http://localhost:8000/features");
  const [values, setValues] = useState(START);
  const [result, setResult] = useState(null);
  const [predError, setPredError] = useState(null);

  // Change one field, keep the rest
  const handleChange = (name, newValue) => {
    setValues({ ...values, [name]: newValue });
  };

  const handlePredict = () => {
    postPredict(values)
      .then((data) => {
        setResult(data);
        setPredError(null);
      })
      .catch((err) => setPredError(err.message));
  };

  // The label uses the CURRENT threshold from the slider
  const usedThreshold = threshold !== null ? threshold : result ? result.threshold : 0.5;
  const isBuyer = result ? result.probability >= usedThreshold : false;

  return (
    <div className="predict">
      <h3>Make a prediction</h3>
      {error && <div>{error}</div>}
      {isPending && <p>Loading...</p>}

      {fields &&
        fields.map((f) => (
          <div key={f.name} style={{ marginBottom: "6px" }}>
            <label>{f.name}: </label>

            {f.type === "number" && (
              <input
                type="number"
                step="any"
                value={values[f.name]}
                onChange={(e) => handleChange(f.name, Number(e.target.value))}
              />
            )}

            {f.type === "category" && (
              // The select works with the INDEX of the option, then we send
              // the original value (so numbers stay numbers, text stays text)
              <select
                value={f.options.indexOf(values[f.name])}
                onChange={(e) => handleChange(f.name, f.options[Number(e.target.value)])}
              >
                {f.options.map((opt, i) => (
                  <option key={i} value={i}>
                    {String(opt)}
                  </option>
                ))}
              </select>
            )}

            {f.type === "boolean" && (
              <input
                type="checkbox"
                checked={values[f.name]}
                onChange={(e) => handleChange(f.name, e.target.checked)}
              />
            )}
          </div>
        ))}

      <button onClick={handlePredict}>Predict</button>

      {predError && <div>{predError}</div>}

      {result && (
        <div style={{ marginTop: "12px" }}>
          <h4>{isBuyer ? "Likely to buy" : "Not likely to buy"}</h4>
          <p>Probability: {(result.probability * 100).toFixed(1)}%</p>
          <p>Threshold used: {usedThreshold.toFixed(2)}</p>
        </div>
      )}
    </div>
  );
};

export default PredictForm;