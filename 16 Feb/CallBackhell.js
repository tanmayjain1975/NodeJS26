fs.reafFile('file1.txt', (err,data1) => {
    if(err) throw err;
    fs.reafFile('file2.txt', (err,data2) => {
        if(err) throw err;
        fs.reafFile('file3.txt', (err,data3) => {
            if(err) throw err;
        });
    });
});