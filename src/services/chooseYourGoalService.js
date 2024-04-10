// import axios from "axios";
// import { chooseYourGoalServive } from "../environment/Environment";

// export const getAllGoalsDataByToken = async (token) => {
//     return await axios.get(`${chooseYourGoalServive}/v1/goals`,
//         {
//             headers: {
//                 'Content-Type': 'application/json',
//                 'Authorization': `Bearer ${token}`,
//             }
//         }
//     )
// }

import api from './axios.config';
import { chooseYourGoalServive, host } from '../environment/Environment';

export const getChooseYourGoalDataByToken = async (token) => {
  return await api.get(`${chooseYourGoalServive}/v1/goals`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      Host: host,
    },
  });
};
