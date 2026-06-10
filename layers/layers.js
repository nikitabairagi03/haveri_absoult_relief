var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_DATA_1 = new ol.format.GeoJSON();
var features_DATA_1 = format_DATA_1.readFeatures(json_DATA_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DATA_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DATA_1.addFeatures(features_DATA_1);
var lyr_DATA_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DATA_1, 
                style: style_DATA_1,
                popuplayertitle: 'DATA',
                interactive: true,
                title: '<img src="styles/legend/DATA_1.png" /> DATA'
            });
var lyr_ar_2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'ar<br />\
    <img src="styles/legend/ar_2_0.png" /> 7.5821<br />\
    <img src="styles/legend/ar_2_1.png" /> 596.8560<br />\
    <img src="styles/legend/ar_2_2.png" /> 627.5076<br />\
    <img src="styles/legend/ar_2_3.png" /> 669.7616<br />\
    <img src="styles/legend/ar_2_4.png" /> 879.8968<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/ar_2.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [8350642.418359, 1605610.035954, 8440521.605146, 1707943.545778]
        })
    });
var format_haveri_utm_3 = new ol.format.GeoJSON();
var features_haveri_utm_3 = format_haveri_utm_3.readFeatures(json_haveri_utm_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_haveri_utm_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_haveri_utm_3.addFeatures(features_haveri_utm_3);
var lyr_haveri_utm_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_haveri_utm_3, 
                style: style_haveri_utm_3,
                popuplayertitle: 'haveri_utm',
                interactive: false,
                title: '<img src="styles/legend/haveri_utm_3.png" /> haveri_utm'
            });

lyr_OSMStandard_0.setVisible(true);lyr_DATA_1.setVisible(true);lyr_ar_2.setVisible(true);lyr_haveri_utm_3.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_DATA_1,lyr_ar_2,lyr_haveri_utm_3];
lyr_DATA_1.set('fieldAliases', {'AR': 'AR', 'RR': 'RR', 'DI': 'DI', 'TRI': 'TRI', 'TWI': 'TWI', 'SPI': 'SPI', 'STI': 'STI', 'DD': 'DD', 'SF': 'SF', });
lyr_haveri_utm_3.set('fieldAliases', {'District': 'District', 'STATE': 'STATE', 'REMARKS': 'REMARKS', 'State_LGD': 'State_LGD', 'DISTRICT_L': 'DISTRICT_L', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_DATA_1.set('fieldImages', {'AR': 'TextEdit', 'RR': 'TextEdit', 'DI': 'TextEdit', 'TRI': 'TextEdit', 'TWI': 'TextEdit', 'SPI': 'TextEdit', 'STI': 'TextEdit', 'DD': 'TextEdit', 'SF': 'TextEdit', });
lyr_haveri_utm_3.set('fieldImages', {'District': 'TextEdit', 'STATE': 'TextEdit', 'REMARKS': 'TextEdit', 'State_LGD': 'TextEdit', 'DISTRICT_L': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_DATA_1.set('fieldLabels', {'AR': 'inline label - visible with data', 'RR': 'hidden field', 'DI': 'hidden field', 'TRI': 'hidden field', 'TWI': 'hidden field', 'SPI': 'hidden field', 'STI': 'hidden field', 'DD': 'hidden field', 'SF': 'hidden field', });
lyr_haveri_utm_3.set('fieldLabels', {'District': 'no label', 'STATE': 'no label', 'REMARKS': 'no label', 'State_LGD': 'no label', 'DISTRICT_L': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_haveri_utm_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});