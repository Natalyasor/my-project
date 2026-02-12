import {useState} from 'react';

const UploadPhotos = () => {
      const [files, setFiles] = useState([]);
const [message, setMessage] = useState("");
const [loading, setLoading] = useState(false);

        const handleChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    if (selectedFiles.length + files.length > 80) {
      alert("Максимум 80 фото!");
      return;
    }
    setFiles((prev) => [...prev, ...selectedFiles]);
  };

  const handleRemove = (index) => {
        setFiles((prev) => prev.filter((_, i) => i !== index));
    };

    const handleUpload = async () => {
        if(files.lengt === 0) {
            alert("Додайте будь'ласка хоча б одне фото!")
            return;
        }
    const formData = new FormData();
    files.forEach((file) => formData.append("photos", file));

    try {
      setLoading(true);
        const res = await fetch("http://localhost:3000/upload", {
      method: "POST",
      body: formData,
    });
  const data = await res.json();
    console.log(data);

   
setMessage("Ваші фото завантаженні, ми з Вами зв'яжемося!");
setFiles([]); 
    } catch (error) {
        console.error(error);
        setMessage("Сталася помилка при завантаженні. Спробуйте ще раз!");
    }finally {
      setLoading(false);
      setTimeout(()=> setMessage(""), 5000);
    }
  };



    return(
        
<div>
  
          <input
        type="file"
        multiple
        accept="image/*"
        onChange={handleChange}
        className="mb-4"
      />
      <div className="grid grid-cols-4 gap-2">
        {files.map((file, i) => (
            <div>
  <img
            key={i}
            src={URL.createObjectURL(file)}
            alt="preview"
            className="w-full h-32 object-cover rounded"
          />
            <button onClick={() => handleRemove(i)} className=' text-red-600' title='Видалити'> Видалити
          </button>
            </div>
        ))}
      </div>
     
     
      
      <button
        onClick={handleUpload}
        disabled={loading}
        className={`px-4 py-2 rounded text-milch hover:text-hell-pink transition-colors duration-300 ease-in-out lg:text-lg md:text-sm font-semibold ${
          loading ?  " bg-gray-400 cursor-not-allowed" : " bg-green w-full hover:bg-dunkel-green"
        }`}
      >
        {loading ? "Завантаження..." : "Завантажити"} 
        
      </button>
      {/* Повідомлення */}
       {message && (
       <div className='mt-4 bg-green-200 text-black p-2 rounded'>
{message}
       </div>
      )}
      
</div>
    );
};
export default UploadPhotos;