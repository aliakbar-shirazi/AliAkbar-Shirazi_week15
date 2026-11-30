import Input from "./main";
import { useState } from "react";

import data from "./cities.json";

function SuggestionsList() {
  const [hint, setHint] = useState("");

  const handleChange = (event) => {
    const value = event.target.value;
    let result = undefined;

    if (!value.trim()) {
      setHint("");
      result = undefined;
      return;
    }
    result = data.find((city) => city.startsWith(value.trim()));
    if (!result) {
      result = data.find((city) => city.includes(value.trim()));
    }
    setHint(result);
  };

  return <Input handleChange={handleChange} hint={hint} />;
}

export default SuggestionsList;
