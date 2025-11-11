var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_areataman_1 = new ol.format.GeoJSON();
var features_areataman_1 = format_areataman_1.readFeatures(json_areataman_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_areataman_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_areataman_1.addFeatures(features_areataman_1);
var lyr_areataman_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_areataman_1, 
                style: style_areataman_1,
                popuplayertitle: 'area taman',
                interactive: true,
                title: '<img src="styles/legend/areataman_1.png" /> area taman'
            });
var format_bangunan_2 = new ol.format.GeoJSON();
var features_bangunan_2 = format_bangunan_2.readFeatures(json_bangunan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bangunan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bangunan_2.addFeatures(features_bangunan_2);
var lyr_bangunan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bangunan_2, 
                style: style_bangunan_2,
                popuplayertitle: 'bangunan',
                interactive: true,
                title: '<img src="styles/legend/bangunan_2.png" /> bangunan'
            });
var format_JalanUtama_3 = new ol.format.GeoJSON();
var features_JalanUtama_3 = format_JalanUtama_3.readFeatures(json_JalanUtama_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanUtama_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanUtama_3.addFeatures(features_JalanUtama_3);
var lyr_JalanUtama_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanUtama_3, 
                style: style_JalanUtama_3,
                popuplayertitle: 'Jalan Utama',
                interactive: true,
                title: '<img src="styles/legend/JalanUtama_3.png" /> Jalan Utama'
            });
var format_Fasilitas_4 = new ol.format.GeoJSON();
var features_Fasilitas_4 = format_Fasilitas_4.readFeatures(json_Fasilitas_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Fasilitas_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fasilitas_4.addFeatures(features_Fasilitas_4);
var lyr_Fasilitas_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Fasilitas_4, 
                style: style_Fasilitas_4,
                popuplayertitle: 'Fasilitas',
                interactive: true,
                title: '<img src="styles/legend/Fasilitas_4.png" /> Fasilitas'
            });
var format_JalanLingkungan_5 = new ol.format.GeoJSON();
var features_JalanLingkungan_5 = format_JalanLingkungan_5.readFeatures(json_JalanLingkungan_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanLingkungan_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanLingkungan_5.addFeatures(features_JalanLingkungan_5);
var lyr_JalanLingkungan_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanLingkungan_5, 
                style: style_JalanLingkungan_5,
                popuplayertitle: 'Jalan Lingkungan',
                interactive: true,
                title: '<img src="styles/legend/JalanLingkungan_5.png" /> Jalan Lingkungan'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_areataman_1.setVisible(true);lyr_bangunan_2.setVisible(true);lyr_JalanUtama_3.setVisible(true);lyr_Fasilitas_4.setVisible(true);lyr_JalanLingkungan_5.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_areataman_1,lyr_bangunan_2,lyr_JalanUtama_3,lyr_Fasilitas_4,lyr_JalanLingkungan_5];
lyr_areataman_1.set('fieldAliases', {'id': 'id', 'taman': 'taman', });
lyr_bangunan_2.set('fieldAliases', {'id': 'id', 'nama': 'nama', });
lyr_JalanUtama_3.set('fieldAliases', {'id': 'id', 'Jalan': 'Jalan', });
lyr_Fasilitas_4.set('fieldAliases', {'id': 'id', 'Fasilitas': 'Fasilitas', 'tipetempat': 'tipetempat', 'latitude': 'latitude', 'longtitude': 'longtitude', });
lyr_JalanLingkungan_5.set('fieldAliases', {'id': 'id', 'Lingkungan': 'Lingkungan', });
lyr_areataman_1.set('fieldImages', {'id': 'TextEdit', 'taman': 'TextEdit', });
lyr_bangunan_2.set('fieldImages', {'id': '', 'nama': '', });
lyr_JalanUtama_3.set('fieldImages', {'id': 'TextEdit', 'Jalan': 'TextEdit', });
lyr_Fasilitas_4.set('fieldImages', {'id': 'TextEdit', 'Fasilitas': 'TextEdit', 'tipetempat': 'TextEdit', 'latitude': 'TextEdit', 'longtitude': 'TextEdit', });
lyr_JalanLingkungan_5.set('fieldImages', {'id': 'TextEdit', 'Lingkungan': 'TextEdit', });
lyr_areataman_1.set('fieldLabels', {'id': 'no label', 'taman': 'no label', });
lyr_bangunan_2.set('fieldLabels', {'id': 'no label', 'nama': 'no label', });
lyr_JalanUtama_3.set('fieldLabels', {'id': 'no label', 'Jalan': 'no label', });
lyr_Fasilitas_4.set('fieldLabels', {'id': 'no label', 'Fasilitas': 'no label', 'tipetempat': 'no label', 'latitude': 'no label', 'longtitude': 'no label', });
lyr_JalanLingkungan_5.set('fieldLabels', {'id': 'no label', 'Lingkungan': 'no label', });
lyr_JalanLingkungan_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});