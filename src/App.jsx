import { useState } from "react";
import "./App.css";
import Header from "./componants/Header";
import StepOne from "./componants/Form/StepOne";
import StepTwo from "./componants/Form/StepTwo";

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [files, setFiles] = useState([
    {
      id: 1,
      name: "Google-certificate.pdf",
      size: "94 KB of 94 KB",
      status: "completed",
      price: 0.03,
    },
    {
      id: 2,
      name: "Google-certificate.pdf",
      size: "94 KB of 94 KB",
      status: "completed",
      price: 0,
    },
  ]);

  const [desiredLimit, setDesiredLimit] = useState({ min: 3.6, max: 4.0 });
  const [buyAmount, setBuyAmount] = useState("3.6");

  const removeFile = (fileId) => {
    setFiles(files.filter((file) => file.id !== fileId));
  };

  const goToStepTwo = () => {
    setCurrentStep(2);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-4">
      <Header />

      {currentStep === 1 ? (
        <StepOne
          files={files}
          setFiles={setFiles}
          removeFile={removeFile}
          buyAmount={buyAmount}
          setBuyAmount={setBuyAmount}
          goToStepTwo={goToStepTwo}
        />
      ) : (
        <StepTwo
          files={files}
          removeFile={removeFile}
          desiredLimit={desiredLimit}
          setDesiredLimit={setDesiredLimit}
          buyAmount={buyAmount}
          setBuyAmount={setBuyAmount}
        />
      )}
    </div>
  );
}

export default App;
