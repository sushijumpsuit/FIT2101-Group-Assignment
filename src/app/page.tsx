"use client";
import Image from "next/image";
import { title } from "process";
import {useState} from 'react';
import PopUp from '@/components/PopUp';
import BacklogCard from "@/components/BacklogCard";
<<<<<<< Updated upstream
=======
import IndividualTaskInfo from "@/components/IndividualTask";
import DropDown from "@/components/DropDown/DropDown";
import NavBar from "@/components/NavigatorBar";
>>>>>>> Stashed changes
export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const bounty = {
    title: "Bounty Title",
    description: "Description",
  }

  const openModal = () => {
    setIsOpen(!isOpen);
  }

  return (
<<<<<<< Updated upstream
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
=======
    <main className="w-full flex min-h-screen ">
      <NavBar />
      <div className="flex-1 flex flex-col items-center justify-between p-24 ml-64">
      <div className="w-full mt-8">
        <BacklogCard /> {/* Add BacklogCard component here */}
      </div>
>>>>>>> Stashed changes
      <div className="flex flex-col items-center justify-center min-h-screen py-2">
        <button onClick={openModal}>Open Pop Up</button>
      </div>
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex">
        <p className="fixed left-0 top-0 flex w-full justify-center border-b border-gray-300 bg-gradient-to-b from-zinc-200 pb-6 pt-8 backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit lg:static lg:w-auto  lg:rounded-xl lg:border lg:bg-gray-200 lg:p-4 lg:dark:bg-zinc-800/30">
          Get started by editing&nbsp;
          <code className="font-mono font-bold">src/app/page.tsx</code>
        </p>
        <div className="fixed bottom-0 left-0 flex h-48 w-full items-end justify-center bg-gradient-to-t from-white via-white dark:from-black dark:via-black lg:static lg:size-auto lg:bg-none">
          <a
            className="pointer-events-none flex place-items-center gap-2 p-8 lg:pointer-events-auto lg:p-0"
            href="https://vercel.com?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            By{" "}
            <Image
              src="/vercel.svg"
              alt="Vercel Logo"
              className="dark:invert"
              width={100}
              height={24}
              priority
            />
          </a>
        </div>
      </div>
      <PopUp isOpen={isOpen} setIsOpen={setIsOpen}>
        <div className="m-6 bg-white p-4 rounded-lg w-full">
          <h1 className="text-2xl font-bold">Example Data</h1>
          <p>Example Data</p>
        </div>
      </PopUp>
<<<<<<< Updated upstream
      <div className="w-full max-w-5xl mt-8">
        <BacklogCard />
=======
      <section className="w-full mt-10">
        <h2 className="text-xl font-bold mb-4">Task Form</h2>
        {/*<DropDown /> {/* Adding your DropDown component */}
      </section>
      <AddTaskPage />
>>>>>>> Stashed changes
      </div>
    </main>
  );
}