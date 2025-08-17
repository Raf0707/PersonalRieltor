import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

// фиксим стандартную иконку в vite
import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconRetinaUrl from "leaflet/dist/images/marker-icon-2x.png";
import shadowUrl from "leaflet/dist/images/marker-shadow.png";

const DefaultIcon = L.icon({
    iconUrl,
    iconRetinaUrl,
    shadowUrl,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

type City = { name: string; lat: number; lng: number };

// Точки (подобрал по карте на фото + крупные города)
const CITIES: City[] = [
    // Европейская часть/Центр
    { name: "Калининград", lat: 54.7104, lng: 20.4522 },
    { name: "Санкт-Петербург", lat: 59.9343, lng: 30.3351 },
    { name: "Петрозаводск", lat: 61.7890, lng: 34.3590 },
    { name: "Вологда", lat: 59.2205, lng: 39.8915 },
    { name: "Архангельск", lat: 64.5393, lng: 40.5170 },
    { name: "Мурманск", lat: 68.9585, lng: 33.0827 },
    { name: "Москва", lat: 55.7558, lng: 37.6176 },
    { name: "Нижний Новгород", lat: 56.2965, lng: 43.9361 },
    { name: "Казань", lat: 55.7963, lng: 49.1088 },
    { name: "Самара", lat: 53.1959, lng: 50.1000 },
    { name: "Саратов", lat: 51.5331, lng: 46.0342 },
    { name: "Воронеж", lat: 51.6608, lng: 39.2003 },
    { name: "Волгоград", lat: 48.7080, lng: 44.5133 },
    { name: "Ростов-на-Дону", lat: 47.2357, lng: 39.7015 },
    { name: "Краснодар", lat: 45.0355, lng: 38.9753 },
    { name: "Ставрополь", lat: 45.0433, lng: 41.9690 },
    { name: "Астрахань", lat: 46.3476, lng: 48.0336 },

    // Урал
    { name: "Пермь", lat: 58.0105, lng: 56.2294 },
    { name: "Екатеринбург", lat: 56.8389, lng: 60.6057 },
    { name: "Челябинск", lat: 55.1644, lng: 61.4368 },
    { name: "Уфа", lat: 54.7388, lng: 55.9721 },
    { name: "Тюмень", lat: 57.1530, lng: 65.5343 },
    { name: "Сургут", lat: 61.2540, lng: 73.3962 },
    { name: "Нижневартовск", lat: 60.9397, lng: 76.5696 },
    { name: "Новый Уренгой", lat: 66.0833, lng: 76.6333 },
    { name: "Норильск", lat: 69.3558, lng: 88.1893 },

    // Сибирь
    { name: "Омск", lat: 54.9885, lng: 73.3242 },
    { name: "Томск", lat: 56.5010, lng: 84.9925 },
    { name: "Кемерово", lat: 55.3552, lng: 86.0873 },
    { name: "Новосибирск", lat: 55.0302, lng: 82.9204 },
    { name: "Барнаул", lat: 53.3470, lng: 83.7784 },
    { name: "Красноярск", lat: 56.0153, lng: 92.8932 },
    { name: "Абакан", lat: 53.7224, lng: 91.4437 },
    { name: "Иркутск", lat: 52.2871, lng: 104.2810 },
    { name: "Улан-Удэ", lat: 51.8335, lng: 107.5842 },
    { name: "Якутск", lat: 62.0355, lng: 129.6755 },

    // Дальний Восток
    { name: "Благовещенск", lat: 50.2906, lng: 127.5272 },
    { name: "Хабаровск", lat: 48.4814, lng: 135.0720 },
    { name: "Комсомольск-на-Амуре", lat: 50.5490, lng: 137.0196 },
    { name: "Южно-Сахалинск", lat: 46.9592, lng: 142.7380 },
    { name: "Владивосток", lat: 43.1155, lng: 131.8855 },
    { name: "Петропавловск-Камчатский", lat: 53.0444, lng: 158.6502 },
    { name: "Магадан", lat: 59.5682, lng: 150.8086 },
    { name: "Анадырь", lat: 64.7337, lng: 177.5080 },
];

const bounds: [[number, number], [number, number]] = [
    [40, 18],   // юго-запад
    [82, 191],  // северо-восток
];

export default function RussiaMapLeaflet() {
    return (
        <div style={{ width: "100%", height: 460, borderRadius: 16, overflow: "hidden", border: "1px solid #efefef" }}>
            <MapContainer
                bounds={bounds}
                boundsOptions={{ padding: [20, 20] }}
                scrollWheelZoom
                style={{ width: "100%", height: "100%" }}
            >
                <TileLayer
                    attribution='&copy; OpenStreetMap'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {CITIES.map((c) => (
                    <Marker key={`${c.name}-${c.lat}`} position={[c.lat, c.lng]}>
                        <Popup>{c.name}</Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
}
