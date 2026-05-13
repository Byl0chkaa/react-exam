interface PosterPreviewProps {
    posterPath?: string
}

export const PosterPreview = ({posterPath}: PosterPreviewProps) => {
    const baseUrl = "http://image.tmdb.org/t/p/";
    const posterSize = 'w500';
    const fullPath = `${baseUrl}/${posterSize}/${posterPath}`;

    return (
        <div>
            <img src={fullPath} alt="Movie Poster"/>
        </div>
    );
};