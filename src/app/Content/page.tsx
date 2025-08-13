"use client";

import Analyse from "@/components/Pages/Analyse/Analyse";
import Permanence from "@/components/Pages/Permanence/Permanence";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { redirect } from "next/navigation";
import React, { useEffect, useState } from "react";

const Content = () => {
  const [typeUser, setTypeUser] = useState<string>("");
  const [reactElement, setReactElement] = useState<React.JSX.Element>();

  useEffect(() => {
    async function fetchTypeUser() {
      const token = localStorage.getItem("access_item");
      if (token === null) {
        redirect("/");
      } else if (token !== null) {
        const content_token = jwtDecode(token);
        if (content_token && content_token.exp !== undefined) {
          if (content_token.exp * 1000 < Date.now()) {
            localStorage.removeItem("access_item");
            redirect("/");
          }
        }
      }
      const response = await axios.get("http://localhost:8082/getInfo", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.status === 200) {
        setTypeUser(response.data.role["api-microservices-test"].roles[0]);
      }
    }

    fetchTypeUser();
    if (typeUser === "permanencier") {
      setReactElement(<Permanence />);
    } else if (typeUser === "admin") {
      setReactElement(<Analyse />);
    }
  }, [typeUser]);
  return <>{reactElement}</>;
};

export default Content;
