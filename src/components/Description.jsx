import React, { useState } from "react";

const Description = () => {
  const [activeTab, setActiveTab] = useState("description");

  return (
    <div className="px-6 md:px-0 bg-gray-100">
      <div className="flex">
        <div
          className={`border border-gray-400 font-semibold p-4 cursor-pointer ${
            activeTab === "description" ? "bg-white border-b-0" : "bg-gray-200"
          }`}
          onClick={() => setActiveTab("description")}
        >
          Description
        </div>
        <div
          className={`border border-gray-400 font-semibold p-4 cursor-pointer ${
            activeTab === "reviews" ? "bg-white border-b-0" : "bg-gray-200"
          }`}
          onClick={() => setActiveTab("reviews")}
        >
          Reviews (122)
        </div>
      </div>

      <div className="border border-gray-400 p-8 bg-white">
        {activeTab === "description" ? (
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga
            quisquam saepe vero, accusantium similique sed eligendi consequuntur
            magni dolores, quam quod minus unde possimus numquam harum, amet
            necessitatibus sunt deleniti autem non nobis cumque debitis! Ratione
            hic, culpa consectetur repudiandae ipsum reprehenderit excepturi et
            maiores quasi voluptates dolores, iste soluta inventore odio
            voluptate ab itaque eos dignissimos. Vel nihil, eos architecto iusto
            iure doloribus ipsa aliquam quasi unde labore reiciendis deleniti
            eaque perferendis omnis. Dolorem doloribus aut aliquid ea vero
            mollitia minima pariatur eum, fuga animi sequi veritatis ut
            recusandae maiores optio, nihil exercitationem temporibus ab
            accusamus cumque amet qui earum! Sapiente optio recusandae facere
            quisquam, assumenda voluptate quo, nostrum iusto dolorum voluptas
            suscipit eius architecto ea facilis earum ipsa, sequi accusantium
            pariatur fugiat laborum quam dolorem. Maiores temporibus fuga
            molestias nihil tempore hic ratione repellendus iste dolorem
            voluptates? Iste ea repellat possimus dolorem est consequatur
            assumenda nam ullam? Nesciunt. Lorem ipsum dolor sit amet
            consectetur adipisicing elit. Atque voluptates optio provident ipsa
            laborum cupiditate, libero deserunt neque veritatis. Aspernatur
            mollitia expedita rerum pariatur qui nemo voluptas id earum magni.
          </p>
        ) : (
          <div>
            <h3 className="font-bold text-lg mb-4">Customer Reviews (122)</h3>
            <div className="border-b pb-4 mb-4">
              <div className="flex items-center mb-2">
                <div className="text-yellow-400">★★★★★</div>
                <span className="ml-2">4.8 out of 5 stars</span>
              </div>
              <p className="text-gray-600">Based on 122 reviews</p>
            </div>
            {/* Ajoutez ici la liste des avis */}
            <p>Les fonctionnalités d'avis seront implémentées ici.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Description;
