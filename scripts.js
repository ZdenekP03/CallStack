const clickArea = document.getElementById("main-div")


const r = new rive.Rive({
    src: "callstack_animated_simple.riv",
    canvas: document.getElementById("rive-canvas1"),
    autoplay: true,
    layout: new rive.Layout({
        fit: rive.Fit.contain,
        alignment: rive.Alignment.Center,
    }),
    artboard: "Artboard", // Optional. If not supplied the default is selected
    stateMachines: "State Machine 1",
    onLoad: () => {
        //r.resizeDrawingSurfaceToCanvas();

        const inputs = r.stateMachineInputs('State Machine 1');
        const step = inputs.find(i => i.name === 'step');
        step.value = 0;

        clickArea.addEventListener("click", ()=>{
            if (step.value < 9 ){
                step.value++;
            }
        });

        clickArea.addEventListener("contextmenu", (event)=>{
            event.preventDefault(); // Prevent right-click menu
            if (step.value > 0){
                step.value--;
            }
        });
    }
});

/*
window.addEventListener('resize', ()=>{
        r.resizeDrawingSurfaceToCanvas();
    })
*/