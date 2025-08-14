import { StyleSheet, Image, Dimensions, View, Text } from 'react-native';
import React, { useState } from 'react';
import Video from 'react-native-video';
import Pdf from 'react-native-pdf';
import { TouchableWithoutFeedback } from 'react-native';

type PostContentProps = {
  contentUri: string;
  contentType: 'image' | 'video' | 'pdf';
  isVisible: boolean;
  onPdfScroll?: (scrolling: boolean) => void;
};

export default function PostContent({
  contentUri,
  contentType,
  isVisible,
  onPdfScroll,
}: PostContentProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  switch (contentType) {
    case 'image':
      return <Image source={{ uri: contentUri }} style={styles.postImage} />;

    case 'video':
      return (
        <Video
          source={{ uri: contentUri }}
          style={styles.postVideo}
          controls
          paused={!isVisible}
          resizeMode={'contain'}
        />
      );

    case 'pdf':
      return (
        <View style={styles.pdfContainer}>
          <TouchableWithoutFeedback
            onPressIn={() => onPdfScroll?.(true)}
            onPressOut={() => onPdfScroll?.(false)}
          >
            <Pdf
              source={{ uri: contentUri, cache: true }}
              style={styles.pdf}
              trustAllCerts={false}
              horizontal={true}
              enablePaging={true}
              spacing={10}
              onPageChanged={(page, numberOfPages) => {
                setCurrentPage(page);
                setTotalPages(numberOfPages);
              }}
              onLoadComplete={numberOfPages => setTotalPages(numberOfPages)}
              onError={error => console.error('PDF error:', error)}
            />
          </TouchableWithoutFeedback>
          <Text style={styles.pageIndicator}>
            Page {currentPage} of {totalPages}
          </Text>
        </View>
      );

    default:
      return null;
  }
}

const styles = StyleSheet.create({
  postImage: {
    width: '100%',
    height: 300,
    resizeMode: 'cover',
  },
  postVideo: {
    width: '100%',
    height: 300,
  },
  pdfContainer: {
    width: '100%',
    height: Dimensions.get('window').height * 0.7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pdf: {
    flex: 1,
    width: Dimensions.get('window').width,
  },
  pageIndicator: {
    color: '#fff',
    fontSize: 12,
    marginTop: 4,
  },
});
