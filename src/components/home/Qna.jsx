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
    <div className="w-full lg:w-[430px]">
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
    <section id="qna" className="bg-ink-950 pb-[120px] pt-[55px] lg:pb-[200px]">
      <div className="mx-auto w-full max-w-[1320px] px-[15px] xl:px-0">
        <div className="font-barlow">
          <h3 className="relative mb-[60px] w-full max-w-[675px] text-[26px] font-semibold leading-[38px] tracking-[2px] text-white lg:mb-[95px] lg:text-[38px] lg:leading-[50px] lg:after:absolute lg:after:bottom-[10px] lg:after:right-[220px] lg:after:h-[5px] lg:after:w-[120px] lg:after:bg-brand lg:after:content-['']">
            FREQUENTLY ASKED QUESTION <br />
            “QUESTION & ANSWER”
          </h3>
        </div>

        <div className="flex flex-col lg:flex-row lg:justify-between">
          <div className="flex border-b-2 border-muted pb-[40px] lg:border-r-2 lg:pb-[75px] lg:pr-[131px]">
            {cell(questions[0])}
          </div>
          <div className="flex border-b-2 border-muted pb-[40px] pt-[40px] lg:border-b-0 lg:pb-[75px] lg:pt-0 lg:pl-[125px]">
            {cell(questions[1])}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:justify-between">
          <div className="flex border-b-2 border-muted pb-[40px] pt-[40px] lg:border-b-0 lg:border-r-2 lg:pb-0 lg:pt-[75px] lg:pr-[125px]">
            {cell(questions[2])}
          </div>
          <div className="flex pt-[40px] lg:pb-0 lg:pt-[75px] lg:pl-[125px]">
            {cell(questions[3])}
          </div>
        </div>
      </div>
    </section>
  );
};
