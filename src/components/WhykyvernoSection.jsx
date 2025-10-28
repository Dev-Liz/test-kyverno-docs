


export const WhykyvernoSection = () => {


    return (
        <div className="container p-20 flex flex-col items-center space-y-5">
            <div className="text-sm capitalize w-40 h-8 bg-primary-50
            rounded-full text-dark-100 font-bold flex justify-center items-center">
                created by Nirmata
            </div> 
            <div className="text-center flex flex-col space-y-3 my-5">
                <h1 className="text-4xl sm:text-4xl font-bold tracking-wide
                capitalize">
                    Why
                  <span className="text-primary-100"> Kyverno?</span>
                </h1>
                <p className="max-w-200">
                    Kyverno, created by Nirmata is the Kubernetes-native policy 
                    engine designed to simplify security, compliance, and 
                    automation by letting you manage policies the same way 
                    you manage your cluster.
                </p>
            </div>
        </div>
    )
}