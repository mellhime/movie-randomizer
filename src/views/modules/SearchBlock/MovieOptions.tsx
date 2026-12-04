import { FC } from "react";

import { Calendar } from "primereact/calendar";
import { MultiSelect } from "primereact/multiselect";
import { Rating } from "primereact/rating";
import { Slider } from "primereact/slider";

import { IGenre } from "@entities";

import { TFilterChangeEvent, TMoviesParams } from "./../types";

interface IProps {
  options: TMoviesParams;
  onChange: (e: TFilterChangeEvent) => void;
  genresList: IGenre[];
}

const MovieOptions: FC<IProps> = ({
  options,
  genresList,
  onChange: handleChange,
}) => {
  const runtimeBorders = `${options.runtime[0]} - ${options.runtime[1]}`;

  return (
    <>
      <div className="flex flex-column w-full gap-5">
        <div className="flex flex-column md:flex-row gap-5 justify-content-around">
          <label className="flex flex-column gap-2 w-full md:flex-1">
            Genres
            <MultiSelect
              name="genres"
              options={genresList}
              optionLabel="name"
              optionValue="id"
              value={options.genres}
              onChange={handleChange}
              data-testid="genres"
              showClear
            />
          </label>
          <label className="flex flex-column gap-2 w-full md:flex-1">
            Release year
            <Calendar
              name="releaseYears"
              value={options.releaseYears}
              onChange={handleChange}
              view="year"
              dateFormat="yy"
              selectionMode="range"
              readOnlyInput
              hideOnRangeSelection
            />
          </label>
        </div>
        <div className="flex flex-column md:flex-row gap-5 justify-content-around">
          <label className="flex flex-column gap-2 w-full md:flex-1">
            Score
            <Rating
              name="score"
              value={options.score}
              onChange={handleChange}
              stars={10}
              className="flex-wrap"
            />
          </label>
          <label className="flex flex-column gap-2 w-full md:flex-1">
            Runtime (min)
            <Slider
              value={options.runtime}
              name="runtime"
              range
              min={0}
              max={500}
              onChange={handleChange}
            />
            {runtimeBorders}
          </label>
        </div>
      </div>
    </>
  );
};

export { MovieOptions };
