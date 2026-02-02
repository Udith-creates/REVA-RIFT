import React, {
    useState,
    useEffect
} from "react";
import axios from "axios";
import indiaMap from "./../assets/indiaMap.png";
import styles from "./ZonalMap.module.css";
import location from "./../assets/location.svg"

const zonalCities = [{
        id: "1",
        name: "Mumbai",
        top: "59%",
        left: "28%"
    },
    {
        id: "2",
        name: "Nagpur",
        top: "53%",
        left: "45%"
    },
    {
        id: "3",
        name: "Bhopal",
        top: "44%",
        left: "41%"
    },
    {
        id: "4",
        name: "Gandhinagar",
        top: "47%",
        left: "27%"
    },
    {
        id: "5",
        name: "Bangalore",
        top: "75%",
        left: "41%"
    },
    {
        id: "6",
        name: "Hyderabad",
        top: "62%",
        left: "43%"
    },
    {
        id: "7",
        name: "Delhi",
        top: "33.5%",
        left: "40%"
    },
    {
        id: "8",
        name: "Chennai",
        top: "77%",
        left: "48%"
    },
    {
        id: "9",
        name: "Nepal",
        top: "30%",
        left: "55%"
    },
    {
        id: "10",
        name: "Ropar",
        top: "27%",
        left: "38%"
    },
    {
        id: "11",
        name: "Jamshedpur",
        top: "47.5%",
        left: "63%"
    },
    {
        id: "12",
        name: "Kolkata",
        top: "49%",
        left: "69%"
    },
    {
        id: "13",
        name: "Kanpur",
        top: "39%",
        left: "47%"
    },
    {
        id: "14",
        name: "Jaipur",
        top: "38%",
        left: "36%"
    },
    {
        id: "15",
        name: "Bhubaneshwar",
        top: "55%",
        left: "63%"
    },
];

const ZonalMap = ({
    onSelectCompi
}) => {
    const [selectedCity, setSelectedCity] = useState(null);
    const [compiList, setCompiList] = useState([]);

    const fetchCityCompis = async (cityId) => {
        try {
            const res = await axios.get(`https://techfest.org/api/zonals/${cityId}/`);
            setCompiList(res.data);
        } catch (err) {
            console.error("Error fetching compis:", err);
        }
    };

    const handleCityClick = (city) => {
        setSelectedCity(city);
        fetchCityCompis(city.id);
    };

    return ( <
        div className = {
            styles.mapWrapper
        } >
        <
        img src = {
            indiaMap
        }
        alt = "India Map"
        className = {
            styles.mapImage
        }
        /> {
            zonalCities.map((city) => ( <
                button key = {
                    city.id
                }
                className = {
                    styles.cityDot
                }
                style = {
                    {
                        top: city.top,
                        left: city.left
                    }
                }
                // onClick={() => handleCityClick(city)}
                >
                <
                img src = {
                    location
                }
                alt = "marker"
                className = {
                    styles.locationIcon
                }
                /> <
                span > {
                    city.name
                } < /span> <
                /button>
            ))
        }

        {
            selectedCity && ( <
                div className = {
                    styles.modal
                } >
                <
                h3 > {
                    selectedCity.name
                }
                Competitions < /h3> <
                ul > {
                    compiList.map((c) => ( <
                        li key = {
                            c.name
                        }
                        onClick = {
                            () => onSelectCompi(c, selectedCity.name)
                        }
                        className = {
                            styles.compiLink
                        } >
                        {
                            c.name
                        }—
                        Prize: {
                            c.prize
                        } <
                        /li>
                    ))
                } <
                /ul> <
                button onClick = {
                    () => setSelectedCity(null)
                } > Close < /button> <
                /div>
            )
        } <
        /div>
    );
};

export default ZonalMap;