export function clsx(
  inputs: Array<string | undefined | null | false>,
): string {
  return inputs.filter(Boolean).join(" ");
}
