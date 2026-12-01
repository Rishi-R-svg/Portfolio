const sendData = async (data) => {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

  if (!accessKey) {
    throw new Error(
      "Email service is not configured. Please set VITE_WEB3FORMS_ACCESS_KEY."
    );
  }

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `New Portfolio Message from ${data.fullname}`,
      from_name: data.fullname,
      name: data.fullname,
      email: data.email,
      replyto: data.email,
      message: data.quarries,
      botcheck: "",
    }),
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(
      result.message || "Failed to send message. Please try again."
    );
  }

  return result;
};

export { sendData };
