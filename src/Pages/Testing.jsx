import React from 'react'
import { useToast } from '../ContextApi/Toastprovider'
import FeedCards from '../Components/Common/Usercard/FeedCards';
import MyProfile from '../Components/Profile/MyProfile';

function Testing() {
  const users = [
  {
    id: 1,
    name: "Hemanth",
    age: 21,
    bio: "Full Stack Developer 🚀",
    photo: "https://lh3.googleusercontent.com/aida-public/AB6AXuD_example"
  },
];

  const handleSwipe = (direction, user) => {
    console.log(direction, user);

    // 🔥 API CALL HERE
    // api.post("/swipe", { userId: user.id, action: direction });
  };
  return (
   <div className=" min-h-[calc(100vh-64px)] flex flex-col items-center justify-center   overflow-hidden ">
      <MyProfile  />
    </div>
  )
}

export default Testing