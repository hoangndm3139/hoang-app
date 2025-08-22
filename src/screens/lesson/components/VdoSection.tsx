import React, {useRef, useState} from 'react';
import {StyleSheet, View, Dimensions, Platform} from 'react-native';
import {VdoPlayerView} from 'vdocipher-rn-bridge';
import HtmlView from '../../../components/HtmlView';
import HTMLView from 'react-native-htmlview';
import WebView from 'react-native-webview';
import Pdf from 'react-native-pdf';
import Colors from '../../../constants/Colors';

const {width: screenWidth, height: screenHeight} = Dimensions.get('window');

let _player: any;

function renderNode(node: any, index: any) {
  if (node.name == 'iframe') {
    const a = node.attribs;
    const iframeHtml = `<iframe src="${a.src}"></iframe>`;
    return (
      <View key={index} style={styles.iframeContainer}>
        <WebView source={{html: iframeHtml}} style={styles.webview} />
      </View>
    );
  }
}

export default function VdoSection({
  videoPlaylist,
  currentVideoIndex,
}: {
  videoPlaylist: any;
  currentVideoIndex: number;
}) {
  return (
    <View style={styles.contentWraper}>
      {videoPlaylist[currentVideoIndex]?.htmlBeforeIframe && (
        <HtmlView value={videoPlaylist[currentVideoIndex]?.htmlBeforeIframe} />
      )}
      {videoPlaylist[currentVideoIndex]?.linkPdf && (
        <View style={styles.pdfContainer}>
          <Pdf
            source={{
              uri: videoPlaylist[currentVideoIndex]?.linkPdf ?? '',
              cache: true,
            }}
            onLoadComplete={numberOfPages => {}}
            onPageChanged={page => {}}
            onError={error => {}}
            onPressLink={uri => {}}
            style={styles.pdf}
            enablePaging={true}
            horizontal={false}
            scale={1.0}
            minScale={1.0}
            maxScale={1.0}
            spacing={0}
            fitPolicy={2} // Thay đổi fitPolicy để PDF fit với container
            enableAntialiasing={true}
            singlePage={false}
            page={1}
            trustAllCerts={false}
            onLoadProgress={() => {}}
            onPageSingleTap={() => {}}
            onScaleChanged={scale => {}}
          />
        </View>
      )}
      {videoPlaylist[currentVideoIndex]?.iframeData &&
        !videoPlaylist[currentVideoIndex]?.isYoutube && (
          <View style={styles.videoContainer}>
            <VdoPlayerView
              ref={player => (_player = player)}
              style={styles.player}
              embedInfo={videoPlaylist[currentVideoIndex].iframeData}
              playWhenReady={false}
            />
          </View>
        )}
      {videoPlaylist[currentVideoIndex]?.iframeYoutubeTag &&
        videoPlaylist[currentVideoIndex]?.isYoutube && (
          <View style={styles.youtubeContainer}>
            <HTMLView
              value={videoPlaylist[currentVideoIndex].iframeYoutubeTag}
              stylesheet={styles}
              renderNode={renderNode}
            />
          </View>
        )}
    </View>
  );
}

const styles = StyleSheet.create({
  contentWraper: {
    flex: 1,
    gap: 12,
    paddingHorizontal: 16,
    marginTop: 16,
    width: '100%',
  },

  videoContainer: {
    width: '100%',
    aspectRatio: 16 / 9, // Tỷ lệ chuẩn cho video
    backgroundColor: Colors.black,
    borderRadius: 8,
    overflow: 'hidden',
  },

  player: {
    width: '100%',
    height: '100%',
  },

  pdfContainer: {
    width: '100%',
    height: screenHeight * 0.7,
    borderRadius: 8,
    backgroundColor: Colors.white,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: Colors.black,
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
      },
      android: {
        elevation: 5,
      },
    }),
  },

  pdf: {
    flex: 1,
    width: '100%',
    height: '100%',
  },

  iframeContainer: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: 8,
    overflow: 'hidden',
  },

  webview: {
    flex: 1,
    width: '100%',
    height: '100%',
  },

  youtubeContainer: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: 8,
    overflow: 'hidden',
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
});
