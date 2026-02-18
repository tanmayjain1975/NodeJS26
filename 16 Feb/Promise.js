const myPromise = new Promise((resolve, reject)=>{
    setTimeout(() => {
        const successs = Math.random() > 0.5;

        if(success){
            resolve('Operation completed successfully');
        }
        else{
            reject(new Error('Operation failed'));
        }
    }, 1000);
});

myPromise
    .then(result => console.log('success:', result))
    .catch(error => console.error('Error:', error.message));