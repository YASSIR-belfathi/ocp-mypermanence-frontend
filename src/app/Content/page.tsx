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
  const [choice, setChoice] = useState<string | null>(null);

  useEffect(() => {
    try {
      const choiceValue = sessionStorage.getItem("choice");
      setChoice(choiceValue);
    } catch {
      setChoice(null);
    }
  }, []);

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
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_URL_GATEWAY}/getInfo`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "true",
          },
        }
      );
      if (response.status === 200) {
        setTypeUser(response.data.role["api-microservices-test"].roles[0]);
      }
    }

    fetchTypeUser();
    if (typeUser === "permanencier") {
      setReactElement(<Permanence />);
    } else if (typeUser === "admin") {
      if (choice !== null && choice !== undefined) {
        if (choice === "permanence") {
          setReactElement(<Permanence />);
        } else if (choice === "analyse") {
          setReactElement(<Analyse />);
        }
      } else if (!choice) {
        setReactElement(<Analyse />);
      }
    }
  }, [typeUser, choice]);
  return <>{reactElement}</>;
};

export default Content;
