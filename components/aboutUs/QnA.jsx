import { React, useState } from 'react'
import Button from '@/components/buttons/button';
import ContactFormModal from '../contactForm/ContactFormModal';


function QnA() {
  const [isModalOpen,setIsModalOpen] = useState(false)
  const handleClick = () => {
   setIsModalOpen(true)
  };

  const questions = [
    {
      title: "How to build your own UX strategy?",
      answer: "Here are five simple steps..."
    },
    {
      title: "Where Could a Career in UX Take You?",
      answer: "Agency vs. In-house vs. Freelance"
    },
    {
      title: "What is a Problem Statement in UX and How to Write One?",
      answer: "A clear and concise statement that defines the problem you're trying to solve."
    },
    {
      title: "What techniques do UX designers employ to arrive at a succinct problem statement?",
      answer: "User research, empathy mapping, and storyboarding are some common methods."
    },
    {
      title: "What obstacles are users facing? What are they trying to do?",
      answer: "Understanding user pain points is crucial for effective UX design."
    }
  ];
  const [expandedIndices, setExpandedIndices] = useState([]);
  const toggleAccordion = (index) => {
    setExpandedIndices((prevIndices) => {
      if (prevIndices.includes(index)) {
        return prevIndices.filter((i) => i !== index);
      } else {
        return [...prevIndices, index];
      }
    });
  };

  return (
    <div>
      <div className="divider px-4 sm:px-[10vw] py-8">
        <ContactFormModal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen}/>
        <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md flex flex-col sm:flex-row items-center justify-evenly">
          <div className="w-full sm:w-1/3 px-4 sm:px-[2vw] mb-6 sm:mb-0">
            <h2 className="text-xl sm:text-[2.5vw] lg:text-[3vw] font-bold mb-4 leading-tight sm:leading-[3.5vw]">
              Frequently Asked Questions
            </h2>
            <div className="w-full h-full py-[2vw] px-[0.2vw]">
              <Button
                size="px-[2vw] py-[0.5vw]"
                name="Contact us"
                onClick={ handleClick}
              />
            </div>
          </div>
          <div className="space-y-4 w-full sm:w-2/3">
            {questions.map((question, index) => (
              <div
                key={index}
                className={`border rounded-lg p-4 cursor-pointer ${expandedIndices.includes(index) ? 'bg-[#FFAB00] text-white' : ''
                  }`}
                onClick={() => toggleAccordion(index)}
              >
                <div className="w-full flex justify-between">
                  <h3 className="text-base sm:text-lg font-semibold mb-2 flex items-center">
                    {question.title}
                  </h3>
                  <span className="ml-2 justify-end font-bold text-lg sm:text-xl">
                    {expandedIndices.includes(index) ? '-' : '+'}
                  </span>
                </div>
                {expandedIndices.includes(index) && (
                  <p className="text-sm sm:text-base text-white">{question.answer}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default QnA