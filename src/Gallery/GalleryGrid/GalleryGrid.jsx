import React, { useState } from 'react';
import GalleryItem from '../GalleryItem/GalleryItem';
import Pagination from '../Pagination/Pagination';


const galleryItems = [
  {
    id: 1,
    category: 'Wildlife',
    title: 'The Serengeti King',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAy_OtgezD1snntkxO02DYE9iomN_c0Y48b3Uqgx0xoVcTS3MXgTlwTTsdNDZTpZut1cRSPlCUZyMigNHTyPAcLzsgwzNU8UTQeRD8_EiVp5AnR4ctbg1w_cZ6Vfx0BrjFNkC6_7c6X47T2XuJWye2wm3mBPJwbMqgv6s6h9U8eaH3ByqOI7p4rbJDx0rC7PlBbAq17sdE7NgUI-6TNZgZaESDy3gWxoZHGuHmf2WmOi7odiCpEdyshksQHJsHtlNJN1bouajRPQ3g',
    size: 'tall'
  },
  {
    id: 2,
    category: 'Beach',
    title: 'Zanzibar Blue',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNrmR0mfDuw5mVTG5MrCV9SRvX0gAV0-tP1Sfk8ofIoUJsK2iaikeQWc1WczopcxkPwqOKOnDBMI-SDrrXWXt9tLgTecxkZGWNYjZur-edSLVJo1hyg5JrrLL63SLr6FPIsskFogKOtxKksXuN1cta9l_eThM11rt-vLnA3qbHZbMBH4HSkqM-xGipmn5qlVt6qSitVDve1djndR8AGoztgDyfg_V3CjuBPvF4ojpQXJCHW9vE3B03LaqzubGsQbsrZfH5sjGKEyI',
    size: 'wide'
  },
  {
    id: 3,
    category: 'Culture',
    title: 'Maasai Heritage',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDx-0JzOSF_xv8yAK78w7cVELLGkZlSM1TejtMpqPkoXIH13fmccKJ27AHVvCm5xkTp_VZDt1TxLAU7hps8uZsc4zh0n9oLRrXz8cuwDda7HeEG-F4DTa4lqzAPgTvgVRyn_jECOFWqa4ZK-4ECTW3MP9GbL0zd5gRNsRjvz_6wqjCLgXjv5AwBIbhZz-xJydc7qUDGDSgeyFgy2le2hWXwScpGNO8tlqC1HWKWuooRO3kxGkh7kZsG-9WYcY1XnGfmI94bmfzzpFo',
    size: 'normal'
  },
  {
    id: 4,
    category: 'Mountain',
    title: 'Roof of Africa',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYP-bElpDLur1gzMCjHey2RM1k2GNBp7TIXaCCvhokbG5HdVdXUYMjebOg60aZxi8pW3AXStfTcF-kgDrQK1vDN9ZMBTOuWxTFxzdLMxW9m8DdDOWw15hngdg58ecpMBM5SFe33RUVzIXM4G0uvjC0UQzqqtD6D7vy8qiiskcTOA1z1nwppsW-7I0nF3ic2ahYRdQElOJv11ZXahoCW9Hg1Ehx891okyfhfNoS0jbqqjO8MZ1Lt-SYBRHSG9XIBTJUW46Dus1Os2M',
    size: 'tall'
  },
  {
    id: 5,
    category: 'Wildlife',
    title: 'Gentle Giants',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC0JVUy-1S_IjHm05hJGoQhy1B3V2iem_lJ96xJAClh-j1YXq-MlayHljcf11knYBC7DB2RSS7VRPrDkJ12Bc5cZqe7BK-jYWoNBRccEwiKE4lTeufvOKJIKeCxopU-kgfpi0lng2092-teUf4E5HAj-NlhSxdMS7bS74upfeOzWAYN2lt_c00L_bQk9UPMnKhat7ATXnaX7CtAoqJ1liYHRz4wTQYxF4zg0kmUAGYgaa7IuSLMUtAvmkZ6PdkTnfKpFkjGfKTtVns',
    size: 'normal'
  },
  {
    id: 6,
    category: 'Culture',
    title: 'Stone Town Flavors',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDzYnaUsQwmoQfIBld93kMJEvskuRktV408dN-wXYx9nefNeqgTOFNzunBh3ptXtYhel9KToFeNTo6-A8qIdbMdvI9brm58WVizrgquFMbpxd_q0v7OhqKA30RY7ZyVrMQi09hY_wELhtFl7ie_BTTqeyKYZLaX3UaGa6Hr-WVsst3cOMbKWUbKHTd2Pbm8DY5qLytZ1qybi8lnFJkPYE9GkOBjpxx5Ha3GZBa7GJ-9cTUiSNvKauay_RfZN-v_coADJ_zI1xFBoGM',
    size: 'wide'
  },
  {
    id: 7,
    category: 'Beach',
    title: 'Nungwi Sunsets',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCo8JCcuU0wL_O4cNWD6b1bV7wlcm35m3YvY_xIRH2HsAXYTPQLgV0wQShvUbbNO8tEkkBhRS23DkCBc44jrzzvNdgCAn1HNXsvSFu9lx4Pi0qfOkZvm3Z_pcnLg8wpzzT46DACf2eVQNznP9yvqqwOtVU2v7DRzBlwCZ8v5K5tEyhX165X50z9-pfpvosEYptlYLQBhAZkIWUfe4K3kPjsBbA7kR1S5xTRKTogKNRKi6Fcg7x-sxNQChyrbnQCEWZBIlbFPpt2i-U',
    size: 'normal'
  }
];

export default function GalleryGrid({ activeCategory }) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const filteredItems = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);

  return (
    <section className="px-6 lg:px-20 pb-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[200px]">
        {currentItems.map((item) => (
          <GalleryItem key={item.id} item={item} />
        ))}
      </div>

      {/* <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      /> */}
    </section>
  );
}