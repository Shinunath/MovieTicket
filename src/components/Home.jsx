import React from 'react'
import Slider from './Slider.jsx'
import NowShow from './NowShow'
import UpcommingMovie from './UpcommingMovie'
import Languages from './Languages.jsx'
import LatestMovie from './LatestMovie.jsx'


export default function Home() {
    return (
        <>
            <Slider />

            <NowShow />
            <UpcommingMovie />
            <Languages />
            <LatestMovie />

        </>
    )
}
