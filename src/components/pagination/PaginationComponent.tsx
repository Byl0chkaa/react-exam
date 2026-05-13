import {useSearchParams} from "react-router-dom";
import {useAppSelector} from "../../redux/hooks/useAppSelector.tsx";
import './PaginationComponent.css'

export const PaginationComponent = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    let currentPage = Number(searchParams.get('page')) || 1;

    const totalPagesFromRedux = useAppSelector(state => state.movieStoreSlice.totalPages);
    const totalPages = totalPagesFromRedux > 500 ? 500 : (totalPagesFromRedux || 500);


    const changePage = (newPage: number) => {
        searchParams.set('page', newPage.toString());
        setSearchParams(searchParams);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="pagination-wrapper">
            <button className="pag-btn"
                onClick={() => changePage(currentPage - 1)} disabled={currentPage <= 1}>
                Previous
            </button>


            <button className="pag-btn"
                onClick={() => changePage(currentPage + 1)} disabled={currentPage >= totalPages}>
                Next
            </button>
        </div>
    );
};