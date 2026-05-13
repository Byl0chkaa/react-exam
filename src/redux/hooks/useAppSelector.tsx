import {useSelector} from "react-redux";
import type { store } from "../store/store";

export const useAppSelector = useSelector.withTypes<ReturnType<typeof store.getState>>()