import type { DocumentData } from "firebase/firestore";

import { IWatchListMovie } from "@entities";

const convertDocToWatchListMovie = (data: DocumentData): IWatchListMovie => ({
  movieId: data.movieId,
  title: data.title,
  posterPath: data.posterPath,
  addedAt: data.addedAt.toDate(),
});

export { convertDocToWatchListMovie };
