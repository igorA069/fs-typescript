interface CoursePartBase {
  name: string;
  exerciseCount: number;
}

interface CoursePartBaseWithDescription extends CoursePartBase {
  description: string;
}

interface CoursePartBasic extends CoursePartBaseWithDescription {
  kind: "basic";
}

interface CoursePartGroup extends CoursePartBase {
  groupProjectCount: number;
  kind: "group";
}

interface CoursePartBackground extends CoursePartBaseWithDescription {
  backgroundMaterial: string;
  kind: "background";
}

export type CoursePart =
  | CoursePartBasic
  | CoursePartGroup
  | CoursePartBackground;

export const Content = (props: { courseParts: Array<CoursePart> }) => (
  <>
    <p>
      {props.courseParts[0].name} {props.courseParts[0].exerciseCount}
    </p>
    <p>
      {props.courseParts[1].name} {props.courseParts[1].exerciseCount}
    </p>
    <p>
      {props.courseParts[2].name} {props.courseParts[2].exerciseCount}
    </p>
  </>
);
