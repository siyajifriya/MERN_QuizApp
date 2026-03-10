import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import axios from "axios";
import * as Action from "../redux/question_reducer";

export const useFetchQestion = () => {

  const dispatch = useDispatch();

  const [getData, setGetData] = useState({
    isLoading: true,
    apiData: [],
    serverError: null
  });

  useEffect(() => {

    async function fetchData() {

      try {

        const response = await axios.get("http://localhost:8080/api/questions");

        console.log("API RESPONSE:", response.data);

        const data = response.data;
        const questions = Array.isArray(data)
          ? data.flatMap(d => d.questions || [])
          : data?.questions || [];

        const answers = Array.isArray(data)
          ? data.flatMap(d => d.answers || [])
          : data?.answers || [];

        console.log("EXTRACTED QUESTIONS:", questions);

        dispatch(
          Action.startExamAction({
            question: questions,
            answers: answers
          })
        );

        setGetData({
          isLoading: false,
          apiData: questions,
          serverError: null
        });

      } catch (error) {

        console.log("ERROR:", error);

        setGetData({
          isLoading: false,
          apiData: [],
          serverError: error
        });

      }

    }

    fetchData();

  }, [dispatch]);

  return [getData];
};

export const MoveNextQuestion = () => async (dispatch) => {
  dispatch(Action.moveNextAction());
};

export const MovePrevQuestion = () => async (dispatch) => {
  dispatch(Action.movePrevAction());
};