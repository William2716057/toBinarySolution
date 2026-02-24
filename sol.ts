const N: number = parseInt(readline());
for (let i = 0; i < N; i++) {
    const X: number = parseInt(readline());
    //convert to binary
    const binary: string = X.toString(2);
    console.log(binary)
}
