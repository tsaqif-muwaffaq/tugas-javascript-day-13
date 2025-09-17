export const brightness = (foto) => ({...foto, brightness: "+10"});
export const contrast = (foto) => ({...foto, contrast: "+20"});

export default function grayscale(foto) {
    return {...foto, filter: "grayscale"};
}
