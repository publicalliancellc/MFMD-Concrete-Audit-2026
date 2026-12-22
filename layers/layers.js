var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSatellite_1 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_SidewalkDamage_2 = new ol.format.GeoJSON();
var features_SidewalkDamage_2 = format_SidewalkDamage_2.readFeatures(json_SidewalkDamage_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SidewalkDamage_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SidewalkDamage_2.addFeatures(features_SidewalkDamage_2);
var lyr_SidewalkDamage_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SidewalkDamage_2, 
                style: style_SidewalkDamage_2,
                popuplayertitle: 'Sidewalk Damage',
                interactive: true,
                title: '<img src="styles/legend/SidewalkDamage_2.png" /> Sidewalk Damage'
            });
var format_SharedDrivewayDamage_3 = new ol.format.GeoJSON();
var features_SharedDrivewayDamage_3 = format_SharedDrivewayDamage_3.readFeatures(json_SharedDrivewayDamage_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SharedDrivewayDamage_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SharedDrivewayDamage_3.addFeatures(features_SharedDrivewayDamage_3);
var lyr_SharedDrivewayDamage_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SharedDrivewayDamage_3, 
                style: style_SharedDrivewayDamage_3,
                popuplayertitle: 'Shared Driveway Damage',
                interactive: true,
                title: '<img src="styles/legend/SharedDrivewayDamage_3.png" /> Shared Driveway Damage'
            });
var format_CurbDamage_4 = new ol.format.GeoJSON();
var features_CurbDamage_4 = format_CurbDamage_4.readFeatures(json_CurbDamage_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CurbDamage_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CurbDamage_4.addFeatures(features_CurbDamage_4);
var lyr_CurbDamage_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CurbDamage_4, 
                style: style_CurbDamage_4,
                popuplayertitle: 'Curb Damage',
                interactive: true,
                title: '<img src="styles/legend/CurbDamage_4.png" /> Curb Damage'
            });

lyr_GoogleHybrid_0.setVisible(true);lyr_GoogleSatellite_1.setVisible(true);lyr_SidewalkDamage_2.setVisible(true);lyr_SharedDrivewayDamage_3.setVisible(true);lyr_CurbDamage_4.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_GoogleSatellite_1,lyr_SidewalkDamage_2,lyr_SharedDrivewayDamage_3,lyr_CurbDamage_4];
lyr_SidewalkDamage_2.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'Name': 'Name', 'Date': 'Date', 'Time': 'Time', 'Lon': 'Lon', 'Lat': 'Lat', 'Altitude': 'Altitude', 'North': 'North', 'Azimuth': 'Azimuth', 'Cam. Maker': 'Cam. Maker', 'Cam. Model': 'Cam. Model', 'Title': 'Title', 'Comment': 'Comment', 'Path': 'Path', 'RelPath': 'RelPath', 'Timestamp': 'Timestamp', 'Images': 'Images', 'Link': 'Link', 'Description': 'Description', });
lyr_SharedDrivewayDamage_3.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'Name': 'Name', 'Date': 'Date', 'Time': 'Time', 'Lon': 'Lon', 'Lat': 'Lat', 'Altitude': 'Altitude', 'North': 'North', 'Azimuth': 'Azimuth', 'Cam. Maker': 'Cam. Maker', 'Cam. Model': 'Cam. Model', 'Title': 'Title', 'Comment': 'Comment', 'Path': 'Path', 'RelPath': 'RelPath', 'Timestamp': 'Timestamp', 'Images': 'Images', 'Link': 'Link', 'Description': 'Description', });
lyr_CurbDamage_4.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'Date': 'Date', 'Time': 'Time', 'Lon': 'Lon', 'Lat': 'Lat', 'Azimuth': 'Azimuth', 'Path': 'Path', 'RelPath': 'RelPath', 'Timestamp': 'Timestamp', 'Images': 'Images', 'Link': 'Link', 'Description': 'Description', });
lyr_SidewalkDamage_2.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'Name': 'TextEdit', 'Date': 'DateTime', 'Time': 'TextEdit', 'Lon': 'TextEdit', 'Lat': 'TextEdit', 'Altitude': 'TextEdit', 'North': 'TextEdit', 'Azimuth': 'TextEdit', 'Cam. Maker': 'TextEdit', 'Cam. Model': 'TextEdit', 'Title': 'TextEdit', 'Comment': 'TextEdit', 'Path': 'TextEdit', 'RelPath': 'ExternalResource', 'Timestamp': 'DateTime', 'Images': 'ExternalResource', 'Link': 'ExternalResource', 'Description': 'TextEdit', });
lyr_SharedDrivewayDamage_3.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'Name': 'TextEdit', 'Date': 'DateTime', 'Time': 'TextEdit', 'Lon': 'TextEdit', 'Lat': 'TextEdit', 'Altitude': 'TextEdit', 'North': 'TextEdit', 'Azimuth': 'TextEdit', 'Cam. Maker': 'TextEdit', 'Cam. Model': 'TextEdit', 'Title': 'TextEdit', 'Comment': 'TextEdit', 'Path': 'TextEdit', 'RelPath': 'ExternalResource', 'Timestamp': 'DateTime', 'Images': 'ExternalResource', 'Link': 'ExternalResource', 'Description': 'TextEdit', });
lyr_CurbDamage_4.set('fieldImages', {'fid': 'TextEdit', 'Name': 'TextEdit', 'Date': 'DateTime', 'Time': 'TextEdit', 'Lon': 'TextEdit', 'Lat': 'TextEdit', 'Azimuth': 'TextEdit', 'Path': 'TextEdit', 'RelPath': 'ExternalResource', 'Timestamp': 'DateTime', 'Images': 'ExternalResource', 'Link': 'TextEdit', 'Description': 'TextEdit', });
lyr_SidewalkDamage_2.set('fieldLabels', {'fid': 'hidden field', 'ID': 'hidden field', 'Name': 'header label - always visible', 'Date': 'no label', 'Time': 'no label', 'Lon': 'hidden field', 'Lat': 'hidden field', 'Altitude': 'hidden field', 'North': 'hidden field', 'Azimuth': 'hidden field', 'Cam. Maker': 'hidden field', 'Cam. Model': 'hidden field', 'Title': 'hidden field', 'Comment': 'hidden field', 'Path': 'hidden field', 'RelPath': 'no label', 'Timestamp': 'hidden field', 'Images': 'hidden field', 'Link': 'hidden field', 'Description': 'hidden field', });
lyr_SharedDrivewayDamage_3.set('fieldLabels', {'fid': 'hidden field', 'ID': 'hidden field', 'Name': 'header label - always visible', 'Date': 'no label', 'Time': 'no label', 'Lon': 'hidden field', 'Lat': 'hidden field', 'Altitude': 'hidden field', 'North': 'hidden field', 'Azimuth': 'hidden field', 'Cam. Maker': 'hidden field', 'Cam. Model': 'hidden field', 'Title': 'hidden field', 'Comment': 'hidden field', 'Path': 'hidden field', 'RelPath': 'no label', 'Timestamp': 'hidden field', 'Images': 'hidden field', 'Link': 'hidden field', 'Description': 'hidden field', });
lyr_CurbDamage_4.set('fieldLabels', {'fid': 'hidden field', 'Name': 'header label - always visible', 'Date': 'no label', 'Time': 'no label', 'Lon': 'hidden field', 'Lat': 'hidden field', 'Azimuth': 'hidden field', 'Path': 'hidden field', 'RelPath': 'no label', 'Timestamp': 'hidden field', 'Images': 'hidden field', 'Link': 'hidden field', 'Description': 'hidden field', });
lyr_CurbDamage_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});