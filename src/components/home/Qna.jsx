import React from "react";

const answer =
  "Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis, iste, sed error at adipisci repellat rem maiores provident voluptatem ipsum autem fugiat.";

const questions = [
  { number: "1", title: "HOW TO DOWNLOAD THE GAME ?" },
  { number: "2", title: "IS THERE ANY AGE RESTRICTIONS ?" },
  { number: "3", title: "HOW TO BECOME A TEAM MEMBER ?" },
  { number: "4", title: "IS THERE ANY REWARD FOR WINNERS ?" },
];

const cell = (question) => (
  <>
    <div className="pr-[42px] pt-[7px]">
      <h3 className="inline-block bg-brand px-[25px] pb-[17px] pt-[13px] font-barlow text-[38px] font-semibold text-white">
        {question.number}
      </h3>
    </div>
    <div className="w-[430px]">
      <h3 className="pb-[12px] font-barlow text-[22px] font-semibold text-white transition duration-300 hover:text-brand">
        {question.title}
      </h3>
      <p className="pb-[12px] font-oswald text-[16px] leading-[24px] text-muted">
        {answer}
      </p>
    </div>
  </>
);

export const Qna = () => {
  return (
    <section id="qna" className="bg-ink-950 pb-[200px] pt-[55px]">
      <div className="mx-auto max-w-[1320px]">
        <div className="font-barlow">
          <h3 className="relative mb-[95px] w-[675px] text-[38px] font-semibold leading-[50px] tracking-[2px] text-white after:absolute after:bottom-[10px] after:right-[220px] after:h-[5px] after:w-[120px] after:bg-brand after:content-['']">
            FREQUENTLY ASKED QUESTION <br />
            “QUESTION & ANSWER”
          </h3>
        </div>

        <div className="flex justify-between">
          <div className="flex border-b-2 border-r-2 border-muted pb-[75px] pr-[131px]">
            {cell(questions[0])}
          </div>
          <div className="flex border-b-2 border-muted pb-[75px] pl-[125px]">
            {cell(questions[1])}
          </div>
        </div>

        <div className="flex justify-between">
          <div className="flex border-r-2 border-muted pr-[125px] pt-[75px]">
            {cell(questions[2])}
          </div>
          <div className="flex pl-[125px] pt-[75px]">
            {cell(questions[3])}
          </div>
        </div>
      </div>
    </section>
  );
};
