export const assertNever = (x: never): void => {
  console.error(
    `Unhandled member of discriminative union: ${JSON.stringify(x)}`,
  );
};
