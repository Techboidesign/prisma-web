export const sentences = (text: string) => text.split(/(?<=\.) (?=[A-Z])/);

/** The first sentence, and the second one too when the first is very short. */
export const brief = (text: string) => {
  const [first, second] = text.split(/(?<=\.) /);
  return first.length < 26 && second ? `${first} ${second}` : first;
};
