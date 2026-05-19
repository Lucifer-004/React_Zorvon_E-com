import React from "react";
import "./collections.css";

const data = [
  {
    title: "Shirt Collection",
    items: [
      { name: "Casual Shirt", price: "$40", img: "https://imgs.search.brave.com/EN5VU5XOgI6xS_a7Mb6r3yl07861EckEAk3XIKuQXSg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMubXludGFzc2V0/cy5jb20vZHByXzIs/cV82MCx3XzIxMCxj/X2xpbWl0LGZsX3By/b2dyZXNzaXZlL2Fz/c2V0cy9pbWFnZXMv/MTE5MDQxMDgvMjAy/MC83LzE0Lzg2OTIw/M2RjLTIwMGEtNDI4/NC05ZDJkLWEwNmZk/NWVhNTgyZDE1OTQ3/MDc1ODU2MDAtUm9h/ZHN0ZXItTWVuLVNo/aXJ0cy0xMDQxNTk0/NzA3NTgzMzg2LTEu/anBn" },
      { name: "Formal Shirt", price: "$60", img: "https://imgs.search.brave.com/rOQx2dgR-urBpLXpLGwxeSrijHxr2BFkPtlfFYB352Y/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jb2Ji/aXRhbHkuY29tL2Nk/bi9zaG9wL2ZpbGVz/L0ZTTUgxNTNLSEFL/STE4XzEuanBnP3Y9/MTc3MzEyMzM1MyZ3/aWR0aD0xMDgw" },
      { name: "Printed Shirt", price: "$50", img: "https://imgs.search.brave.com/d_lsVu1gmiQGHqgvn68cuPdwy565X-RoprarVX-8yH0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMtamlvY2RuLmFq/aW8uY29tL21lZGlh/cy9zeXNfbWFzdGVy/L3Jvb3QvMjAyMzEx/MTAvNkgwbS82NTRl/NDI0NWFmYTRjZjQx/ZjU4MjI1NzEvYnJp/dGlzaF9jbHViX25h/dnlfYmx1ZV9tZW5f/cHJpbnRlZF9zbGlt/X2ZpdF9zaGlydC5q/cGc" },
      {name: "Chinese shirt", price: "$45" , img:"https://peplosjeans.in/cdn/shop/files/22.png?v=1709533617&width=1080"}
    ]
  },
  {
    title: "Pant Collection",
    items: [
      { name: "Jeans", price: "$70", img: "https://imgs.search.brave.com/YzVGOpm_2tbQrbN0idj-BozPYl8wPgAGxBJx7VVlZLM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/dXJiYW5vZmFzaGlv/bi5jb20vY2RuL3No/b3AvZmlsZXMvamVh/bmxvb3NlLWRibHVl/LTEuanBnP3Y9MTc2/MzQ2MTQyNQ" },
      { name: "Chinos", price: "$65", img: "https://imgs.search.brave.com/j9o9Vt41dZTsEU6wFfRzjkdQxVTr5QIwBLoa3SR7lJ4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9wYW50/cHJvamVjdC5jb20v/Y2RuL3Nob3AvZmls/ZXMvRFNDNzkzOC5q/cGc_dj0xNzUzMjU2/MzMwJndpZHRoPTIw/MDA" },
      { name: "Cargo Pants", price: "$80", img: "https://imgs.search.brave.com/1G2u0i-GHOonNesT2ARLzEMNKO9Gkkm0Q7dq7zFz9yc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NzF2eWlSLWZmQUwu/anBn" },
      {name: "Polo Pants", price: "$60" , img:"https://imgs.search.brave.com/CUwkSxEY-STf4g7EhLRrKNysH7XRB--Xr6dJHtjLw0Y/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NjF5ZkFGUFktdkwu/anBn"}
    ]
  },
  {
    title: "Accessories",
    items: [
      { name: "Watch", price: "$120", img: "https://imgs.search.brave.com/AqJS7jn5lJEUSSRWzs6sBJkkN-37E5AZXMkdjXHIf1Q/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9ydWtt/aW5pbTIuZmxpeGNh/cnQuY29tL2ltYWdl/LzYxMi82MTIveGlm/MHEvd2F0Y2gvcy9o/L2IvMS1hYng2NzAw/LWJyLW1nLXN0LWFi/cmV4by1tZW4tcmVz/aXplZC0yLW9yaWdp/bmFsLWltYWhocWp5/cnl5ejV2cXEuanBl/Zz9xPTcw" },
      { name: "Cap", price: "$25", img: "https://imgs.search.brave.com/CjblNhQnEzwxjCYr-hHkJkWeLCWCGmpWQalpw_B2eXM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hZG4t/c3RhdGljMS5ueWth/YS5jb20vbnlrZGVz/aWduc3R1ZGlvLWlt/YWdlcy9wdWIvbWVk/aWEvY2F0YWxvZy9w/cm9kdWN0L2MvYS9j/YTY5ODcxMjU4Mzc4/NTE2X2cwLmpwZz9y/bmQ9MjAyMDA1MjYx/OTUyMDAmdHI9dy0y/NTY" },
      { name: "Sunglasses", price: "$45", img: "https://imgs.search.brave.com/hj5W5qPxN8uvf6NyzWn4zTu9rORQLixwuf5uRLN6_rI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzI4LzYx/LzNmLzI4NjEzZjJj/MThjM2MxZjU2ZTRl/YzQ0Zjk2YzI1NTIz/LmpwZw" },
      {name: "Wallet", price: "$50" , img:"https://imgs.search.brave.com/udRchaVHGn-WyFJcq_pJRS661gIBUZVec-S0IN-dbq0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91cmJh/bmZvcmVzdC5jby5p/bi9jZG4vc2hvcC9m/aWxlcy8zXy1fQ29w/eV83Y2FiOWFkZS03/MGY4LTQ4NDItYTkw/OC01MWJmZjNiN2Nm/ZDUucG5nP3Y9MTc1/MTExMzgzNSZ3aWR0/aD0xMTAw"}
    ]
  }
];

function Collections() {
  return (
    <div className="collections">
      {data.map((section, index) => (
        <div key={index} className="collection-section">
          <h2>{section.title}</h2>

          <div className="grid">
            {section.items.map((item, i) => (
              <div className="card" key={i}>
                <img src={item.img} alt={item.name} />
                <h3>{item.name}</h3>
                <p>{item.price}</p>
                <button>Add to Cart</button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Collections;