import React from 'react';
import Hero from '../components/Hero';
import Mission from '../components/Mission';
import Amenities from '../components/Amenities';
import ClassStudioDetails from '../components/ClassStudioDetails';
import SuccessStories from '../components/SuccessStories';

const Home = () => {
  return (
    <>
      <Hero />
      <Mission />
      <Amenities />
      <ClassStudioDetails />
      <SuccessStories />
    </>
  );
};

export default Home;
