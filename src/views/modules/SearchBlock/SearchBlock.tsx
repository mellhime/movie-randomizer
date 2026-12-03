import { FC, useState } from "react";

import { Button } from "primereact/button";
import { Card } from "primereact/card";

import { useGetMovies } from "@modules";
import { IGenre, IMovie } from "@entities";

import { TFilterChangeEvent, TMoviesParams } from "./../types";
import { randChoice, randomPage } from "./helpers";
import { MovieOptions } from "./MovieOptions";

const INITIAL_STATE: TMoviesParams = {
  genres: [],
  releaseYears: [],
  runtime: [60, 180],
  score: 0,
  page: 1,
};

const PAGES_LIMIT = 500;

interface IProps {
  onMovieChange: (movie: IMovie) => void;
  genresList: IGenre[];
}

const SearchBlock: FC<IProps> = ({
  genresList,
  onMovieChange: handleMovieChange,
}) => {
  const [movieOptions, setMovieOptions] =
    useState<TMoviesParams>(INITIAL_STATE);
  const { handleGetMoviesList } = useGetMovies();

  const handleChange = (event: TFilterChangeEvent) => {
    const name = "target" in event ? event.target.name : "runtime";

    setMovieOptions({ ...movieOptions, [name]: event.value });
  };

  const handleSubmit = () => {
    handleGetMoviesList({
      ...movieOptions,
      page: randomPage(PAGES_LIMIT),
    }).then((data) => {
      const randomMovie: IMovie = randChoice(data.results);
      handleMovieChange(randomMovie);
    });
  };

  return (
    <>
      <h2>Search options</h2>
      <Card className="search-card w-full">
        <form className="flex align-items-center flex-column">
          <MovieOptions
            options={movieOptions}
            onChange={handleChange}
            genresList={genresList}
          />
          <Button
            className="p-button-secondary m-5"
            type="button"
            onClick={handleSubmit}
          >
            Get a random movie
          </Button>
        </form>
      </Card>
    </>
  );
};

export { SearchBlock };
