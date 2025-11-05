var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleHybrid_1 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_OpenStreetMap_2 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_tha_rds2THA_roads_3 = new ol.format.GeoJSON();
var features_tha_rds2THA_roads_3 = format_tha_rds2THA_roads_3.readFeatures(json_tha_rds2THA_roads_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_tha_rds2THA_roads_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_tha_rds2THA_roads_3.addFeatures(features_tha_rds2THA_roads_3);
var lyr_tha_rds2THA_roads_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_tha_rds2THA_roads_3, 
                style: style_tha_rds2THA_roads_3,
                popuplayertitle: 'tha_rds (2) THA_roads',
                interactive: true,
                title: '<img src="styles/legend/tha_rds2THA_roads_3.png" /> tha_rds (2) THA_roads'
            });
var format_Cafe_khonKaenSheet21_4 = new ol.format.GeoJSON();
var features_Cafe_khonKaenSheet21_4 = format_Cafe_khonKaenSheet21_4.readFeatures(json_Cafe_khonKaenSheet21_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Cafe_khonKaenSheet21_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Cafe_khonKaenSheet21_4.addFeatures(features_Cafe_khonKaenSheet21_4);
cluster_Cafe_khonKaenSheet21_4 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Cafe_khonKaenSheet21_4
});
var lyr_Cafe_khonKaenSheet21_4 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Cafe_khonKaenSheet21_4, 
                style: style_Cafe_khonKaenSheet21_4,
                popuplayertitle: 'Cafe_khon Kaen(Sheet2) (1)',
                interactive: true,
                title: '<img src="styles/legend/Cafe_khonKaenSheet21_4.png" /> Cafe_khon Kaen(Sheet2) (1)'
            });

lyr_OSMStandard_0.setVisible(true);lyr_GoogleHybrid_1.setVisible(true);lyr_OpenStreetMap_2.setVisible(true);lyr_tha_rds2THA_roads_3.setVisible(true);lyr_Cafe_khonKaenSheet21_4.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_GoogleHybrid_1,lyr_OpenStreetMap_2,lyr_tha_rds2THA_roads_3,lyr_Cafe_khonKaenSheet21_4];
lyr_tha_rds2THA_roads_3.set('fieldAliases', {'MED_DESCRI': 'MED_DESCRI', 'RTT_DESCRI': 'RTT_DESCRI', 'F_CODE_DES': 'F_CODE_DES', 'ISO': 'ISO', 'ISOCOUNTRY': 'ISOCOUNTRY', });
lyr_Cafe_khonKaenSheet21_4.set('fieldAliases', {'Name': 'Name', 'Addres': 'Addres', 'Latitude': 'Latitude', 'Longgitude': 'Longgitude', });
lyr_tha_rds2THA_roads_3.set('fieldImages', {'MED_DESCRI': 'TextEdit', 'RTT_DESCRI': 'TextEdit', 'F_CODE_DES': 'TextEdit', 'ISO': 'TextEdit', 'ISOCOUNTRY': 'TextEdit', });
lyr_Cafe_khonKaenSheet21_4.set('fieldImages', {'Name': 'TextEdit', 'Addres': 'TextEdit', 'Latitude': 'TextEdit', 'Longgitude': 'TextEdit', });
lyr_tha_rds2THA_roads_3.set('fieldLabels', {'MED_DESCRI': 'no label', 'RTT_DESCRI': 'no label', 'F_CODE_DES': 'no label', 'ISO': 'no label', 'ISOCOUNTRY': 'no label', });
lyr_Cafe_khonKaenSheet21_4.set('fieldLabels', {'Name': 'inline label - visible with data', 'Addres': 'inline label - visible with data', 'Latitude': 'inline label - visible with data', 'Longgitude': 'inline label - visible with data', });
lyr_Cafe_khonKaenSheet21_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});