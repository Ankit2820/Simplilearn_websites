import Image from "next/image";
import Header from '../components/Header';
import Explore from '../components/Explore'
import Event from '../components/Event'
import Featured from '../components/Featured'
import Example from '../components/Examples'
import MainSection from '../components/MainSection'
import Footer from '../components/Footer'
export default function Home() {
  return (
    <>
    <Header />
    <MainSection/>
    <Explore/>
    <Featured/>
    <Example/>
    
    <Event/>
    <Footer/>
    </>
  );
}
