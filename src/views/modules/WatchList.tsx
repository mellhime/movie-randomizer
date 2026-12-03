import { FC, useEffect, useState } from "react";

import { UserInfo } from "@firebase/auth";
import { Button } from "primereact/button";

import { IMAGE_URL, texts } from "@lib";
import { IWatchListMovie } from "@entities";
import { formatTimestamp, watchlistService } from "@services";

interface IProps {
  currentUser: UserInfo | null;
}

const WatchList: FC<IProps> = ({ currentUser }) => {
  const [watchList, setWatchList] = useState<IWatchListMovie[]>([]);

  useEffect(() => {
    if (!currentUser) return;

    watchlistService
      .loadWatchlist(currentUser.uid)
      .then((movies) => setWatchList(movies));
  }, [currentUser]);

  const handleClick = async (movieId: number) => {
    if (!currentUser) return;

    watchlistService
      .removeFromWatchlist(movieId, currentUser.uid)
      .then(() =>
        setWatchList((prev) =>
          prev.filter((movie) => movie.movieId !== movieId),
        ),
      );
  };

  return (
    <>
      {!watchList.length && <p>{texts.app.emptyWatchlist}</p>}

      {watchList.map((movie) => (
        <div
          key={movie.movieId}
          className="flex w-full max-w-30rem gap-4 align-items-start p-3 border-round surface-100 mb-3"
        >
          <img
            src={IMAGE_URL + movie.posterPath}
            alt={movie.title}
            className="watchlist-poster flex-shrink-0"
          />

          <div className="flex flex-column justify-content-between gap-3 min-w-0">
            <div>
              <h3 className="watchlist-title m-0">{movie.title}</h3>
            </div>
            <span className="text-sm">
              {texts.app.added}: {formatTimestamp(movie.addedAt)}
            </span>

            <div>
              <Button
                label={texts.buttons.removeFromWatchList}
                type="button"
                className="p-button-secondary"
                onClick={() => handleClick(movie.movieId)}
              />
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export { WatchList };
