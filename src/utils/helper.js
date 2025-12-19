const fs = require('fs');

const writeToFile = async (filePath, data) => {
    try {
        fs.writeFileSync(filePath, data, {
            encoding: 'utf8',
            flag: 'w',
        });
        console.log('File was written successfully')
    } catch (error) {
        console.error(error);
        console.error('Writing to the csv report failed');
    }
}

const convertArrayToCsvFormat = (header, arrayData, delimiter) => {
    let data = header.join(delimiter) + '\n';
    arrayData.forEach(product => {
        data = data + product.join(delimiter) + '\n';
    });
    return data;
};

module.exports = {
    convertArrayToCsvFormat,
    writeToFile
}
