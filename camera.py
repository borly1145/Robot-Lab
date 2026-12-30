"""Display upright video from Stream > Camera > Stream Video."""
import cv2

from asMagic import CameraDataSubscriber

HOST = "192.168.153.105"  # iPhone IP, or "usb" / "usb:DEVICE_UDID".


def main():
    sub = CameraDataSubscriber(HOST, conflate=True)
    try:
        while True:
            data = sub.receive(timeout=100)
            if data is not None and data.has_color_image:
                data.show_image("asMagic camera")
            if cv2.waitKey(1) & 0xFF in (27, ord("q")):
                break
    except (KeyboardInterrupt, StopIteration):
        pass
    finally:
        sub.close()
        cv2.destroyAllWindows()


if __name__ == "__main__":
    main()