var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_OSMStandard_1 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 0.600000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_BatasAdministrasiKelurahan_2 = new ol.format.GeoJSON();
var features_BatasAdministrasiKelurahan_2 = format_BatasAdministrasiKelurahan_2.readFeatures(json_BatasAdministrasiKelurahan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasAdministrasiKelurahan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasAdministrasiKelurahan_2.addFeatures(features_BatasAdministrasiKelurahan_2);
var lyr_BatasAdministrasiKelurahan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasAdministrasiKelurahan_2, 
                style: style_BatasAdministrasiKelurahan_2,
                popuplayertitle: 'Batas Administrasi Kelurahan',
                interactive: false,
                title: '<img src="styles/legend/BatasAdministrasiKelurahan_2.png" /> Batas Administrasi Kelurahan'
            });
var format_LokasiArenaOlahraga_3 = new ol.format.GeoJSON();
var features_LokasiArenaOlahraga_3 = format_LokasiArenaOlahraga_3.readFeatures(json_LokasiArenaOlahraga_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LokasiArenaOlahraga_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LokasiArenaOlahraga_3.addFeatures(features_LokasiArenaOlahraga_3);
var lyr_LokasiArenaOlahraga_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LokasiArenaOlahraga_3, 
                style: style_LokasiArenaOlahraga_3,
                popuplayertitle: 'Lokasi Arena Olahraga',
                interactive: false,
                title: '<img src="styles/legend/LokasiArenaOlahraga_3.png" /> Lokasi Arena Olahraga'
            });
var format_LokasiRumahSakit_4 = new ol.format.GeoJSON();
var features_LokasiRumahSakit_4 = format_LokasiRumahSakit_4.readFeatures(json_LokasiRumahSakit_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LokasiRumahSakit_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LokasiRumahSakit_4.addFeatures(features_LokasiRumahSakit_4);
var lyr_LokasiRumahSakit_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LokasiRumahSakit_4, 
                style: style_LokasiRumahSakit_4,
                popuplayertitle: 'Lokasi Rumah Sakit',
                interactive: true,
                title: '<img src="styles/legend/LokasiRumahSakit_4.png" /> Lokasi Rumah Sakit'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_OSMStandard_1.setVisible(true);lyr_BatasAdministrasiKelurahan_2.setVisible(true);lyr_LokasiArenaOlahraga_3.setVisible(true);lyr_LokasiRumahSakit_4.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_OSMStandard_1,lyr_BatasAdministrasiKelurahan_2,lyr_LokasiArenaOlahraga_3,lyr_LokasiRumahSakit_4];
lyr_BatasAdministrasiKelurahan_2.set('fieldAliases', {'qc_id': 'qc_id', 'kdppum': 'kdppum', 'namobj': 'namobj', 'remark': 'remark', 'kdpbps': 'kdpbps', 'fcode': 'fcode', 'luaswh': 'luaswh', 'uupp': 'uupp', 'srs_id': 'srs_id', 'lcode': 'lcode', 'metadata': 'metadata', 'kdebps': 'kdebps', 'kdepum': 'kdepum', 'kdcbps': 'kdcbps', 'kdcpum': 'kdcpum', 'kdbbps': 'kdbbps', 'kdbpum': 'kdbpum', 'wadmkd': 'wadmkd', 'wiadkd': 'wiadkd', 'wadmkc': 'wadmkc', 'wiadkc': 'wiadkc', 'wadmkk': 'wadmkk', 'wiadkk': 'wiadkk', 'wadmpr': 'wadmpr', 'wiadpr': 'wiadpr', 'tipadm': 'tipadm', 'shape_leng': 'shape_leng', 'shape_area': 'shape_area', });
lyr_LokasiArenaOlahraga_3.set('fieldAliases', {'qc_id': 'qc_id', 'namobj': 'namobj', 'fcode': 'fcode', 'remark': 'remark', 'srs_id': 'srs_id', 'lcode': 'lcode', 'metadata': 'metadata', 'shape_leng': 'shape_leng', 'shape_area': 'shape_area', });
lyr_LokasiRumahSakit_4.set('fieldAliases', {'qc_id': 'qc_id', 'namobj': 'namobj', 'fcode': 'fcode', 'lcode': 'lcode', 'remark': 'remark', 'metadata': 'metadata', 'srs_id': 'srs_id', 'tiprst': 'tiprst', 'jplyrs': 'jplyrs', 'alamat': 'alamat', });
lyr_BatasAdministrasiKelurahan_2.set('fieldImages', {'qc_id': '', 'kdppum': '', 'namobj': '', 'remark': '', 'kdpbps': '', 'fcode': '', 'luaswh': '', 'uupp': '', 'srs_id': '', 'lcode': '', 'metadata': '', 'kdebps': '', 'kdepum': '', 'kdcbps': '', 'kdcpum': '', 'kdbbps': '', 'kdbpum': '', 'wadmkd': '', 'wiadkd': '', 'wadmkc': '', 'wiadkc': '', 'wadmkk': '', 'wiadkk': '', 'wadmpr': '', 'wiadpr': '', 'tipadm': '', 'shape_leng': '', 'shape_area': '', });
lyr_LokasiArenaOlahraga_3.set('fieldImages', {'qc_id': '', 'namobj': '', 'fcode': '', 'remark': '', 'srs_id': '', 'lcode': '', 'metadata': '', 'shape_leng': '', 'shape_area': '', });
lyr_LokasiRumahSakit_4.set('fieldImages', {'qc_id': '', 'namobj': '', 'fcode': '', 'lcode': '', 'remark': '', 'metadata': '', 'srs_id': '', 'tiprst': '', 'jplyrs': '', 'alamat': '', });
lyr_BatasAdministrasiKelurahan_2.set('fieldLabels', {'qc_id': 'no label', 'kdppum': 'no label', 'namobj': 'no label', 'remark': 'no label', 'kdpbps': 'no label', 'fcode': 'no label', 'luaswh': 'no label', 'uupp': 'no label', 'srs_id': 'no label', 'lcode': 'no label', 'metadata': 'no label', 'kdebps': 'no label', 'kdepum': 'no label', 'kdcbps': 'no label', 'kdcpum': 'no label', 'kdbbps': 'no label', 'kdbpum': 'no label', 'wadmkd': 'no label', 'wiadkd': 'no label', 'wadmkc': 'no label', 'wiadkc': 'no label', 'wadmkk': 'no label', 'wiadkk': 'no label', 'wadmpr': 'no label', 'wiadpr': 'no label', 'tipadm': 'no label', 'shape_leng': 'no label', 'shape_area': 'no label', });
lyr_LokasiArenaOlahraga_3.set('fieldLabels', {'qc_id': 'no label', 'namobj': 'no label', 'fcode': 'no label', 'remark': 'no label', 'srs_id': 'no label', 'lcode': 'no label', 'metadata': 'no label', 'shape_leng': 'no label', 'shape_area': 'no label', });
lyr_LokasiRumahSakit_4.set('fieldLabels', {'qc_id': 'inline label - always visible', 'namobj': 'inline label - always visible', 'fcode': 'inline label - always visible', 'lcode': 'inline label - always visible', 'remark': 'inline label - always visible', 'metadata': 'inline label - always visible', 'srs_id': 'inline label - always visible', 'tiprst': 'inline label - always visible', 'jplyrs': 'inline label - always visible', 'alamat': 'inline label - always visible', });
lyr_LokasiRumahSakit_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});