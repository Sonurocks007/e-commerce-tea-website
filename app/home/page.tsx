"use client"

import { Montserrat } from "next/font/google";
import FeatureStrips from "../components/home/FeatureStrips";
import HeroSection from "../components/home/HeroSection";
import LastBlog from "../components/home/LastBlog";
import OurCollection from "../components/home/Ourcollection";
import Wholesalers from "../components/home/WholeSalers";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { AppDispatch } from "../redux/store";
import { RootState } from "../redux/store";
import { useEffect } from "react";
import { fetchCollections } from "../redux/slices/collectionSlice";
const montserrat = Montserrat({
  subsets: ["latin"],      
  weight: ["400", "600"], 
});


export default function Home() {

  
    const dispatch = useDispatch<AppDispatch>();
    const { items } = useSelector(
      (state: RootState) => state.collections
    );
  
    useEffect(() => {
      dispatch(fetchCollections());
    }, [dispatch]);
  
    useEffect(() => {
    if (items.length > 0) {
      console.log(items);
      console.log("Hii")
    }
  }, [items]);
  return(
    <div className={`${montserrat.className}`}>
      <HeroSection/>
      <FeatureStrips/>
      <OurCollection collections={items}/>
      <LastBlog/>
      <Wholesalers/>
    </div>
  )
}
