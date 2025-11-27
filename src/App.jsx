import React from 'react'
import { Section1 } from './components/section1/Section1'


const App = () => {
  const users = [
   {
    img: "https://media.istockphoto.com/id/840531052/photo/smiling-businessman-or-worker-standing-in-suit-near-office-building.jpg?s=612x612&w=0&k=20&c=15m58u4P5X-hznFRlhPCI-nGOdZBxqVktfXS1vS98yQ=",
    intro: "Customer who is completely satisfied with the services.",
    tag: "Satisfied"
  },
  {
    img: "https://media.istockphoto.com/id/1481370371/photo/portrait-of-enthusiastic-hispanic-young-woman-working-on-computer-in-a-modern-bright-office.jpg?s=2048x2048&w=is&k=20&c=YoX2W4NG8ZvsPp2Ss_iyh2Qm6W_3PUerimucPpyA_tQ=",
    intro: "Customer who receives services but not enough to meet needs.",
    tag: "Underserved"
  },
  {
    img: "https://media.istockphoto.com/id/1457878227/photo/business-people-having-a-meeting-in-a-tech-company.jpg?s=612x612&w=0&k=20&c=G15Z82qB7v1BVzqZ9eu_wrnDQPrxUEatXyb_TGKdu_s=",
    intro: "Customer with limited or no access to formal banking systems.",
    tag: "Underbanked"
  }
];

  return (
    <div>
      <Section1 users={users}/>
    </div>
  )
}

export default App
