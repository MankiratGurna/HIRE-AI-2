import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";
import {
  Loader2,
  Brain,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

function InterviewQuestions() {
  const { interviewId } = useParams();
  const navigate = useNavigate();

  const [interview, setInterview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [current, setCurrent] = useState(0);
  const [answer, setAnswer] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchInterview();
  }, []);

  const fetchInterview = async () => {
  try {
    const res = await api.get(`/interviews/${interviewId}`);

    const data = res.data.interview;

    setInterview(data);

    // Resume from the first unanswered question
    const nextQuestion = data.questions.findIndex(
      (q) => !q.answer || q.answer.trim() === ""
    );

    if (nextQuestion === -1) {
      // All questions answered
      setCurrent(data.questions.length - 1);
    } else {
      // Jump to first unanswered question
      setCurrent(nextQuestion);
    }

  } catch (err) {
    console.log(err);
    alert("Unable to load interview.");
  } finally {
    setLoading(false);
  }
};

  const submitAnswer = async () => {
    if (!answer.trim()) {
      return alert("Please write your answer.");
    }

    try {
      setSubmitting(true);

      const question = interview.questions[current];

      await api.post(
        `/interviews/${interviewId}/questions/${question.id}/answer`,
        {
          answer,
        }
      );

      if (current + 1 < interview.questions.length) {
        setCurrent((prev) => prev + 1);
        setAnswer("");
      } else {
        await api.post(`/interviews/${interviewId}/complete`);

        navigate(`/dashboard/student/interview/result/${interviewId}`);
      }
    } 
    catch (err) {
  console.log(err);

  const message = err.response?.data?.message;

  if (message === "Interview already completed") {
    navigate(`/dashboard/student/interview/result/${interviewId}`);
    return;
  }

  if (message === "Question already answered") {
    fetchInterview();
    return;
  }

  alert(message || "Unable to submit answer.");
}
    finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2
          className="animate-spin text-blue-600"
          size={55}
        />
      </div>
    );
  }

  const question = interview.questions[current];

  const progress =
    ((current + 1) / interview.questions.length) * 100;

  return (
    <div className="max-w-5xl mx-auto">

      {/* Header */}

      <div className="flex justify-between items-center mb-8">

        <div>

          <h1 className="text-4xl font-bold">

            AI Interview

          </h1>

          <p className="text-gray-500 mt-2">

            Answer each question honestly.

          </p>

        </div>

        <div className="bg-blue-100 px-5 py-3 rounded-xl">

          <Brain className="text-blue-600 mx-auto" />

          <p className="font-semibold mt-1">

            Question {current + 1}/{interview.questions.length}

          </p>

        </div>

      </div>

      {/* Progress */}

      <div className="w-full bg-gray-200 rounded-full h-3 mb-10">

        <div
          className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 h-3 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        ></div>

      </div>

      {/* Question */}

      <div className="bg-white rounded-3xl shadow-xl p-10">

        <div className="flex items-center gap-3 mb-6">

          <CheckCircle className="text-blue-600" />

          <h2 className="text-2xl font-bold">

            Interview Question

          </h2>

        </div>

        <div className="bg-slate-100 rounded-2xl p-8">

          <p className="text-xl leading-9">

            {question.question}

          </p>

        </div>

        <textarea
          rows={9}
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Write your answer here..."
          className="w-full mt-8 border rounded-2xl p-6 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={submitAnswer}
          disabled={submitting}
          className="w-full mt-8 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white py-4 rounded-2xl text-lg font-semibold flex items-center justify-center gap-3 hover:scale-[1.02] transition"
        >
          {submitting ? (
            <>
              <Loader2
                className="animate-spin"
                size={22}
              />
              Submitting...
            </>
          ) : current + 1 === interview.questions.length ? (
            <>
              Finish Interview
              <CheckCircle size={22} />
            </>
          ) : (
            <>
              Next Question
              <ArrowRight size={22} />
            </>
          )}
        </button>

      </div>

    </div>
  );
}

export default InterviewQuestions;