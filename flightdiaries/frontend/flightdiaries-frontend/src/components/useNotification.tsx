import { useState } from "react";

const useNotification = () => {
  const [errorMessages, setErrorMessages] = useState<string[]>([]);

  const setNotification = (input: string[]): void => {
    setErrorMessages(input);
    setTimeout(() => {
      setErrorMessages([]);
    }, 5000);
  };

  const notificationComponent = (
    <div>
      {errorMessages.map((errorMessage) => (
        <p key={errorMessage} style={{ color: "red" }}>
          {errorMessage}
        </p>
      ))}
    </div>
  );

  return { notificationComponent, setNotification };
};

export default useNotification;
