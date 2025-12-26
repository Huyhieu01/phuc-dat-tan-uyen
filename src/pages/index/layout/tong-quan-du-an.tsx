import React, { FC } from "react"
import { Box, Button } from "zmp-ui"

import nen1 from "static/nen-1.jpg"

export const TongQuanDuAn: FC = () => {

    return (
        <Box className="col-inner m-4">
            <Box className="text-center"
                style={{
                    backgroundImage: `url(${nen1})`,
                    backgroundSize: 'cover',
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                }}
            >
                <div className="mt-8">
                    <h2 className="font-tinhHoaHoiTu font-bold" style={{ fontSize: "1.8em", textTransform: "uppercase", color: "#1f726f" }}>
                        TỔNG QUAN DỰ ÁN
                    </h2>
                </div>

                <br />
                <div className="font-content text-[#4a5d52] text-[1em] text-left " style={{ lineHeight: "30px" }}>
                    <ul className="list-disc ml-8"><li>Tên dự án:<strong> KHU NOXH PHÚC ĐẠT TOWER - TÂN UYÊN</strong></li>
                        <li>Vị trí: Khu dân cư Phúc Đạt, Phường Tân Hiệp, Tp Tân Uyên, Tỉnh Bình Dư</li>
                        <li>Chủ đầu tư:<strong> Công Ty TNHH Sản Xuất Và Thương Mại Phúc Đạt</strong></li>
                        <li>Tổng diện tích khu đất: 11.440,8 m2</li>
                        <li>Diện tích xây dựng: 4.125,9 m2</li>
                        <li>Quy mô: 3 Block cao 18 tầng, 1 tầng hầm với tổng số 936 căn hộ, 39 căn shophouse và Trung tâm thương mại tầng 2</li>
                        <li>Tiện ích: Nhà trẻ(700m2) - Khu sinh hoạt cộng đồng(744m2) - Hồ bơi tràn bờ & Sân vườn(hơn 700m2) - Phòng gym (200m2)</li>
                        <li>Loại hình sản phẩm: Nhà ở Xã Hội</li>
                    </ul>
                </div>
            </Box>
        </Box>
    );
};