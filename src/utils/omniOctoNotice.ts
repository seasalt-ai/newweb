/** Open the "moving to Omni Octo" popup from code (links open it on their own). */
export const openOmniOctoNotice = (): void => {
  window.dispatchEvent(new CustomEvent('omniocto:notice'));
};
